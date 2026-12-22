import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  constantTimeEqualText,
  hashPassword,
  resolveSessionSecret,
  signAuthToken,
  verifyAuthToken,
  verifyPassword,
} from "./auth.mjs";
import { OorjaStore } from "./store.mjs";

const ALLOWED_UPLOAD_MIMES = new Map([
  ["image/png", ".png"],
  ["image/jpeg", ".jpg"],
  ["image/jpg", ".jpg"],
  ["image/webp", ".webp"],
  ["image/gif", ".gif"],
  ["application/pdf", ".pdf"],
]);

const EXT_TO_MIME = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".pdf": "application/pdf",
};

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_PDF_BYTES = 25 * 1024 * 1024;

function readRequestBuffer(req, maxBytes) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(Object.assign(new Error("Payload too large"), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

async function parseJsonBody(req, maxBytes = 1024 * 1024) {
  const buf = await readRequestBuffer(req, maxBytes);
  if (buf.length === 0) return {};
  try {
    return JSON.parse(buf.toString("utf8"));
  } catch {
    throw Object.assign(new Error("Invalid JSON body"), { statusCode: 400 });
  }
}

function sendJson(res, status, data, corsOrigin) {
  const body = JSON.stringify(data);
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  };
  if (corsOrigin) {
    headers["Access-Control-Allow-Origin"] = corsOrigin;
    headers["Access-Control-Allow-Headers"] =
      "Content-Type, Authorization, X-Upload-Filename";
    headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS";
    headers["Vary"] = "Origin";
  }
  res.writeHead(status, headers);
  res.end(body);
}

function resolveCorsOrigin(originHeader, allowedOrigins, allowVercelPreviews) {
  if (!originHeader) return "*";
  if (allowedOrigins.includes("*")) return originHeader;
  if (allowedOrigins.includes(originHeader)) return originHeader;
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(originHeader)) {
    return originHeader;
  }
  if (
    allowVercelPreviews &&
    /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(originHeader)
  ) {
    return originHeader;
  }
  return "";
}

function sanitizeUploadBase(rawName, fallback = "asset") {
  const stripped = String(rawName || fallback)
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return stripped || fallback;
}

export function createBackendServer({
  rootDir = process.cwd(),
  dataDir = process.env.OORJA_DATA_DIR || path.join(rootDir, "backend", "data"),
  seedPath = path.join(rootDir, "public", "data", "club-data.json"),
  uploadsDir = process.env.OORJA_UPLOADS_DIR || path.join(rootDir, "public", "uploads"),
  syncPublicJson = process.env.SYNC_PUBLIC_JSON !== "false",
  allowVercelPreviews = process.env.ALLOW_VERCEL_PREVIEWS !== "false",
  allowedOrigins = (
    process.env.ALLOWED_ORIGINS ||
    "http://localhost:3000,http://127.0.0.1:3000,https://oorja-club.github.io"
  )
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
} = {}) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  const store = new OorjaStore({ dataDir, seedPath, syncPublicJson });
  const sessionSecret = resolveSessionSecret(dataDir);
  const inquiryHits = new Map();

  const isAuthConfigured = () => {
    if (process.env.OORJA_ADMIN_PASSWORD?.trim()) return true;
    return Boolean(store.getMeta("admin_password_hash"));
  };

  const checkPassword = (candidate) => {
    const envPass = process.env.OORJA_ADMIN_PASSWORD?.trim();
    if (envPass) {
      return constantTimeEqualText(candidate, envPass);
    }
    const dbHash = store.getMeta("admin_password_hash");
    return verifyPassword(candidate, dbHash);
  };

  const requireAuth = (req) => {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : "";
    return verifyAuthToken(token, sessionSecret);
  };

  const server = http.createServer(async (req, res) => {
    const reqUrl = new URL(req.url || "/", "http://127.0.0.1");
    const pathname = reqUrl.pathname;
    const corsOrigin = resolveCorsOrigin(
      req.headers.origin,
      allowedOrigins,
      allowVercelPreviews
    );

    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "Access-Control-Allow-Origin": corsOrigin || "*",
        "Access-Control-Allow-Headers":
          "Content-Type, Authorization, X-Upload-Filename",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Max-Age": "86400",
      });
      res.end();
      return;
    }

    try {
      // Static serve uploaded images & magazine PDFs with byte-range support
      if (req.method === "GET" && pathname.startsWith("/uploads/")) {
        const filename = path.basename(decodeURIComponent(pathname));
        if (!filename || filename === ".gitkeep") {
          sendJson(res, 404, { error: "Not found" }, corsOrigin);
          return;
        }
        const resolved = path.resolve(uploadsDir, filename);
        if (
          !resolved.startsWith(path.resolve(uploadsDir) + path.sep) ||
          !fs.existsSync(resolved)
        ) {
          sendJson(res, 404, { error: "Not found" }, corsOrigin);
          return;
        }
        const ext = path.extname(resolved).toLowerCase();
        const mime = EXT_TO_MIME[ext] || "application/octet-stream";
        const stat = fs.statSync(resolved);
        const forceDownload = reqUrl.searchParams.get("download") === "1";
        const disposition = `${forceDownload ? "attachment" : "inline"}; filename="${filename.replace(/"/g, "")}"`;

        const baseHeaders = {
          "Content-Type": mime,
          "Accept-Ranges": "bytes",
          "Cache-Control": "public, max-age=31536000, immutable",
          "Access-Control-Allow-Origin": corsOrigin || "*",
          ...(ext === ".pdf" || forceDownload
            ? { "Content-Disposition": disposition }
            : {}),
        };

        const rangeHeader = req.headers.range;
        if (rangeHeader && /^bytes=\d*-\d*$/.test(rangeHeader)) {
          const [rawStart, rawEnd] = rangeHeader.replace("bytes=", "").split("-");
          const start = rawStart ? Number(rawStart) : 0;
          const end = rawEnd ? Math.min(Number(rawEnd), stat.size - 1) : stat.size - 1;
          if (start >= 0 && end >= start && end < stat.size) {
            res.writeHead(206, {
              ...baseHeaders,
              "Content-Range": `bytes ${start}-${end}/${stat.size}`,
              "Content-Length": end - start + 1,
            });
            fs.createReadStream(resolved, { start, end }).pipe(res);
            return;
          }
        }

        res.writeHead(200, {
          ...baseHeaders,
          "Content-Length": stat.size,
        });
        fs.createReadStream(resolved).pipe(res);
        return;
      }

      if (req.method === "GET" && (pathname === "/" || pathname === "/api/health")) {
        sendJson(
          res,
          200,
          {
            ok: true,
            service: "oorja-club-api",
            engine: "sqlite",
            timestamp: new Date().toISOString(),
          },
          corsOrigin
        );
        return;
      }

      if (req.method === "POST" && pathname === "/api/inquiries") {
        const ip =
          String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "anon")
            .split(",")[0]
            .trim();
        const nowMs = Date.now();
        const recent = (inquiryHits.get(ip) || []).filter((t) => nowMs - t < 60_000);
        if (recent.length >= 12) {
          sendJson(
            res,
            429,
            { error: "Too many submissions in a minute. Please wait briefly." },
            corsOrigin
          );
          return;
        }
        recent.push(nowMs);
        inquiryHits.set(ip, recent);

        const body = await parseJsonBody(req, 32 * 1024);
        const inquiry = store.createInquiry(body);
        sendJson(res, 201, { ok: true, inquiry }, corsOrigin);
        return;
      }

      if (req.method === "GET" && pathname === "/api/auth/status") {
        sendJson(
          res,
          200,
          {
            configured: isAuthConfigured(),
            envManaged: Boolean(process.env.OORJA_ADMIN_PASSWORD?.trim()),
          },
          corsOrigin
        );
        return;
      }

      if (req.method === "POST" && pathname === "/api/auth/setup") {
        if (isAuthConfigured()) {
          sendJson(
            res,
            409,
            { error: "Admin passcode is already configured. Please sign in." },
            corsOrigin
          );
          return;
        }
        const body = await parseJsonBody(req);
        const password = String(body.password || "").trim();
        if (password.length < 6) {
          sendJson(
            res,
            400,
            { error: "Passcode must be at least 6 characters long." },
            corsOrigin
          );
          return;
        }
        store.setMeta("admin_password_hash", hashPassword(password));
        const session = signAuthToken(sessionSecret);
        sendJson(res, 201, { ok: true, ...session }, corsOrigin);
        return;
      }

      if (req.method === "POST" && pathname === "/api/auth/login") {
        if (!isAuthConfigured()) {
          sendJson(
            res,
            400,
            { error: "Admin passcode not initialized yet. Run initial setup first." },
            corsOrigin
          );
          return;
        }
        const body = await parseJsonBody(req);
        const password = String(body.password || "");
        if (!checkPassword(password)) {
          sendJson(res, 401, { error: "Incorrect admin passcode." }, corsOrigin);
          return;
        }
        const session = signAuthToken(sessionSecret);
        sendJson(res, 200, { ok: true, ...session }, corsOrigin);
        return;
      }

      if (req.method === "GET" && pathname === "/api/announcements") {
        const bundle = store.getBundle();
        const includeHidden = reqUrl.searchParams.get("all") === "1";
        const announcements = includeHidden
          ? bundle.announcements
          : bundle.announcements.filter((a) => a.active !== false);
        sendJson(res, 200, { announcements }, corsOrigin);
        return;
      }

      if (req.method === "GET" && pathname === "/api/magazine") {
        const bundle = store.getBundle();
        sendJson(res, 200, { magazine: bundle.magazine }, corsOrigin);
        return;
      }

      if (req.method === "GET" && pathname === "/api/content") {
        const bundle = store.getBundle();
        const batchFilter = reqUrl.searchParams.get("batch");
        const wingFilter = reqUrl.searchParams.get("wing");
        if (batchFilter || wingFilter) {
          bundle.members = bundle.members.filter((m) => {
            if (batchFilter && batchFilter !== "All Batches" && m.batch !== batchFilter) {
              return false;
            }
            if (wingFilter && wingFilter !== "All Wings" && m.wing !== wingFilter) {
              return false;
            }
            return true;
          });
        }
        sendJson(res, 200, bundle, corsOrigin);
        return;
      }

      // All mutation routes require a valid signed session token
      const claims = requireAuth(req);
      if (!claims) {
        sendJson(res, 401, { error: "Authentication required" }, corsOrigin);
        return;
      }

      if (req.method === "POST" && pathname === "/api/auth/password") {
        if (process.env.OORJA_ADMIN_PASSWORD?.trim()) {
          sendJson(
            res,
            400,
            { error: "Passcode is managed via OORJA_ADMIN_PASSWORD environment variable." },
            corsOrigin
          );
          return;
        }
        const body = await parseJsonBody(req);
        const current = String(body.currentPassword || "");
        const next = String(body.newPassword || "").trim();
        if (!checkPassword(current)) {
          sendJson(res, 401, { error: "Current passcode is incorrect." }, corsOrigin);
          return;
        }
        if (next.length < 6) {
          sendJson(
            res,
            400,
            { error: "New passcode must be at least 6 characters long." },
            corsOrigin
          );
          return;
        }
        store.setMeta("admin_password_hash", hashPassword(next));
        sendJson(res, 200, { ok: true }, corsOrigin);
        return;
      }

      if (req.method === "PUT" && pathname === "/api/content") {
        const body = await parseJsonBody(req, 2 * 1024 * 1024);
        const updated = store.replaceBundle(body);
        sendJson(res, 200, updated, corsOrigin);
        return;
      }

      if (req.method === "PUT" && pathname === "/api/content/site") {
        const body = await parseJsonBody(req);
        const siteConfig = store.updateSiteConfig(body);
        sendJson(res, 200, { siteConfig }, corsOrigin);
        return;
      }

      if (req.method === "PUT" && pathname === "/api/content/announcements") {
        const body = await parseJsonBody(req);
        const announcements = store.replaceAnnouncements(
          Array.isArray(body) ? body : body.announcements || []
        );
        sendJson(res, 200, { announcements }, corsOrigin);
        return;
      }

      if (req.method === "POST" && pathname === "/api/content/announcements") {
        const body = await parseJsonBody(req);
        const announcement = store.upsertAnnouncement(body);
        sendJson(res, 201, { announcement }, corsOrigin);
        return;
      }

      if (req.method === "PUT" && pathname.startsWith("/api/content/announcements/")) {
        const id = decodeURIComponent(pathname.slice("/api/content/announcements/".length));
        const body = await parseJsonBody(req);
        const announcement = store.upsertAnnouncement({ ...body, id });
        sendJson(res, 200, { announcement }, corsOrigin);
        return;
      }

      if (req.method === "DELETE" && pathname.startsWith("/api/content/announcements/")) {
        const id = decodeURIComponent(pathname.slice("/api/content/announcements/".length));
        const out = store.deleteAnnouncement(id);
        sendJson(res, out.deleted ? 200 : 404, out, corsOrigin);
        return;
      }

      if (req.method === "PUT" && pathname === "/api/content/batches") {
        const body = await parseJsonBody(req);
        const batches = store.replaceBatches(Array.isArray(body) ? body : body.batches || []);
        sendJson(res, 200, { batches }, corsOrigin);
        return;
      }

      if (req.method === "POST" && pathname === "/api/content/batches") {
        const body = await parseJsonBody(req);
        const batches = store.upsertBatch(body);
        sendJson(res, 201, { batches }, corsOrigin);
        return;
      }

      if (req.method === "PUT" && pathname.startsWith("/api/content/batches/")) {
        const id = decodeURIComponent(pathname.slice("/api/content/batches/".length));
        const body = await parseJsonBody(req);
        const batches = store.upsertBatch({ ...body, id });
        sendJson(res, 200, { batches }, corsOrigin);
        return;
      }

      if (req.method === "DELETE" && pathname.startsWith("/api/content/batches/")) {
        const id = decodeURIComponent(pathname.slice("/api/content/batches/".length));
        const out = store.deleteBatch(id);
        sendJson(res, out.deleted ? 200 : 404, out, corsOrigin);
        return;
      }

      if (req.method === "PUT" && pathname === "/api/content/achievements") {
        const body = await parseJsonBody(req);
        const achievements = store.replaceAchievements(
          Array.isArray(body) ? body : body.achievements || []
        );
        sendJson(res, 200, { achievements }, corsOrigin);
        return;
      }

      if (req.method === "PUT" && pathname === "/api/content/magazine") {
        const body = await parseJsonBody(req);
        const magazine = store.updateMagazine(body);
        sendJson(res, 200, { magazine }, corsOrigin);
        return;
      }

      if (req.method === "PUT" && pathname === "/api/content/mentors") {
        const body = await parseJsonBody(req);
        const mentors = store.replaceMentors(
          Array.isArray(body) ? body : body.mentors || []
        );
        sendJson(res, 200, { mentors }, corsOrigin);
        return;
      }

      if (req.method === "PUT" && pathname === "/api/content/members") {
        const body = await parseJsonBody(req, 1024 * 1024);
        const members = store.replaceMembers(
          Array.isArray(body) ? body : body.members || []
        );
        sendJson(res, 200, { members }, corsOrigin);
        return;
      }

      if (req.method === "POST" && pathname === "/api/content/members") {
        const body = await parseJsonBody(req);
        const member = store.upsertMember(body);
        sendJson(res, 201, { member }, corsOrigin);
        return;
      }

      if (req.method === "PUT" && pathname.startsWith("/api/content/members/")) {
        const id = decodeURIComponent(pathname.slice("/api/content/members/".length));
        const body = await parseJsonBody(req);
        const member = store.upsertMember({ ...body, id });
        sendJson(res, 200, { member }, corsOrigin);
        return;
      }

      if (req.method === "DELETE" && pathname.startsWith("/api/content/members/")) {
        const id = decodeURIComponent(pathname.slice("/api/content/members/".length));
        const out = store.deleteMember(id);
        sendJson(res, out.deleted ? 200 : 404, out, corsOrigin);
        return;
      }

      if (req.method === "GET" && pathname === "/api/inquiries") {
        sendJson(res, 200, { inquiries: store.listInquiries() }, corsOrigin);
        return;
      }

      if (req.method === "PUT" && pathname.startsWith("/api/inquiries/")) {
        const id = decodeURIComponent(pathname.slice("/api/inquiries/".length));
        const body = await parseJsonBody(req);
        const updated = store.updateInquiryStatus(id, body.status);
        sendJson(
          res,
          updated ? 200 : 404,
          updated ? { inquiry: updated } : { error: "Not found" },
          corsOrigin
        );
        return;
      }

      if (req.method === "DELETE" && pathname.startsWith("/api/inquiries/")) {
        const id = decodeURIComponent(pathname.slice("/api/inquiries/".length));
        const out = store.deleteInquiry(id);
        sendJson(res, out.deleted ? 200 : 404, out, corsOrigin);
        return;
      }

      // Supports raw binary uploads (image/* or application/pdf up to 25MB) AND JSON dataUrl payloads
      if (req.method === "POST" && pathname === "/api/upload") {
        const contentType = String(req.headers["content-type"] || "")
          .split(";")[0]
          .trim()
          .toLowerCase();

        let mime = "";
        let ext = "";
        let buffer = null;
        let requestedName =
          reqUrl.searchParams.get("filename") ||
          String(req.headers["x-upload-filename"] || "asset");

        if (ALLOWED_UPLOAD_MIMES.has(contentType)) {
          mime = contentType;
          ext = ALLOWED_UPLOAD_MIMES.get(mime);
          const maxAllowed = mime === "application/pdf" ? MAX_PDF_BYTES : MAX_IMAGE_BYTES;
          buffer = await readRequestBuffer(req, maxAllowed);
          if (buffer.length === 0) {
            sendJson(res, 400, { error: "Uploaded file is empty." }, corsOrigin);
            return;
          }
          if (mime === "application/pdf" && !buffer.subarray(0, 5).equals(Buffer.from("%PDF-"))) {
            sendJson(res, 400, { error: "Uploaded file is not a valid PDF document." }, corsOrigin);
            return;
          }
        } else {
          const body = await parseJsonBody(req, 16 * 1024 * 1024);
          requestedName = String(body.filename || requestedName);
          const dataUrl = String(body.dataUrl || "");
          const match = dataUrl.match(
            /^data:((?:image|application)\/[a-zA-Z0-9+.-]+);base64,(.+)$/
          );
          if (!match) {
            sendJson(
              res,
              400,
              { error: "Unsupported or invalid upload payload." },
              corsOrigin
            );
            return;
          }
          mime = match[1].toLowerCase();
          ext = ALLOWED_UPLOAD_MIMES.get(mime);
          if (!ext) {
            sendJson(
              res,
              400,
              { error: "Only PNG, JPG, WebP, GIF, or PDF uploads are supported." },
              corsOrigin
            );
            return;
          }
          buffer = Buffer.from(match[2], "base64");
          const maxAllowed = mime === "application/pdf" ? MAX_PDF_BYTES : MAX_IMAGE_BYTES;
          if (buffer.length > maxAllowed) {
            sendJson(
              res,
              413,
              { error: `Uploaded file exceeds ${Math.round(maxAllowed / (1024 * 1024))}MB limit.` },
              corsOrigin
            );
            return;
          }
          if (mime === "application/pdf" && !buffer.subarray(0, 5).equals(Buffer.from("%PDF-"))) {
            sendJson(res, 400, { error: "Uploaded file is not a valid PDF document." }, corsOrigin);
            return;
          }
        }

        const safeBase = sanitizeUploadBase(
          requestedName,
          ext === ".pdf" ? "spark-issue" : "asset"
        );
        const fileName = `${safeBase}-${crypto.randomUUID().slice(0, 8)}${ext}`;
        fs.writeFileSync(path.join(uploadsDir, fileName), buffer);
        sendJson(
          res,
          201,
          {
            url: `/uploads/${fileName}`,
            filename: fileName,
            mime,
            sizeBytes: buffer.length,
          },
          corsOrigin
        );
        return;
      }

      sendJson(res, 404, { error: "Route not found" }, corsOrigin);
    } catch (err) {
      const code = err?.statusCode || 500;
      sendJson(
        res,
        code,
        { error: err?.message || "Internal server error" },
        corsOrigin
      );
    }
  });

  return {
    server,
    store,
    close: () =>
      new Promise((resolve) => {
        server.close(() => {
          store.close();
          resolve();
        });
      }),
  };
}

const isEntrypoint =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isEntrypoint) {
  const port = Number(process.env.PORT || 4000);
  const host = process.env.HOST || "0.0.0.0";
  const { server } = createBackendServer();
  server.listen(port, host, () => {
    console.log(`Oorja backend API running at http://${host}:${port}`);
  });
}

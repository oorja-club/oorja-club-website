import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

function base64UrlEncode(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function base64UrlDecode(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/");
  const mod = padded.length % 4;
  const full = mod === 0 ? padded : padded + "=".repeat(4 - mod);
  return Buffer.from(full, "base64").toString("utf8");
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || typeof storedHash !== "string") return false;
  const parts = storedHash.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, hexKey] = parts;
  const candidate = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hexKey, "hex");
  if (candidate.length !== expected.length) return false;
  return crypto.timingSafeEqual(candidate, expected);
}

export function resolveSessionSecret(dataDir) {
  const envSecret = process.env.OORJA_SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  const keyFile = path.join(dataDir, ".session-key");
  try {
    if (fs.existsSync(keyFile)) {
      const existing = fs.readFileSync(keyFile, "utf8").trim();
      if (existing.length >= 32) return existing;
    }
  } catch {
    // Regenerate below
  }
  fs.mkdirSync(dataDir, { recursive: true });
  const fresh = crypto.randomBytes(32).toString("hex");
  fs.writeFileSync(keyFile, fresh, { mode: 0o600 });
  return fresh;
}

export function signAuthToken(secret, payloadExtra = {}) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "HS256", typ: "OORJA" }));
  const payload = base64UrlEncode(
    JSON.stringify({
      sub: "oorja-admin",
      iat: now,
      exp: now + SESSION_TTL_SECONDS,
      ...payloadExtra,
    })
  );
  const body = `${header}.${payload}`;
  const sig = base64UrlEncode(
    crypto.createHmac("sha256", secret).update(body).digest()
  );
  return { token: `${body}.${sig}`, expiresIn: SESSION_TTL_SECONDS };
}

export function verifyAuthToken(token, secret) {
  if (!token || typeof token !== "string") return null;
  const segments = token.split(".");
  if (segments.length !== 3) return null;
  const [headerB64, payloadB64, sigB64] = segments;
  const body = `${headerB64}.${payloadB64}`;
  const expectedSig = base64UrlEncode(
    crypto.createHmac("sha256", secret).update(body).digest()
  );

  const a = Buffer.from(sigB64);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const claims = JSON.parse(base64UrlDecode(payloadB64));
    const now = Math.floor(Date.now() / 1000);
    if (!claims?.exp || claims.exp < now) return null;
    return claims;
  } catch {
    return null;
  }
}

export function constantTimeEqualText(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

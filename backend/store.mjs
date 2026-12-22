import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

function makeId(prefix) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

function deriveInitials(name, fallback = "OO") {
  const cleaned = String(name || "")
    .replace(/[\[\]]/g, "")
    .trim();
  if (!cleaned) return fallback;
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function deepMergeSections(stored, defaults) {
  const out = {};
  const keys = new Set([
    ...Object.keys(defaults || {}),
    ...Object.keys(stored || {}),
  ]);
  for (const key of keys) {
    out[key] = {
      ...(defaults?.[key] || { visible: true, heading: "", subtitle: "" }),
      ...(stored?.[key] || {}),
    };
  }
  return out;
}

export class OorjaStore {
  constructor({ dataDir, seedPath, syncPublicJson = false }) {
    this.dataDir = dataDir;
    this.seedPath = seedPath;
    this.syncPublicJson = syncPublicJson;
    fs.mkdirSync(dataDir, { recursive: true });
    this.dbPath = path.join(dataDir, "oorja.db");
    this.db = new DatabaseSync(this.dbPath);
    this.db.exec("PRAGMA journal_mode = WAL;");
    this.initSchema();
    this.seedIfEmpty();
  }

  readSeedFallback() {
    if (!fs.existsSync(this.seedPath)) return null;
    try {
      return JSON.parse(fs.readFileSync(this.seedPath, "utf8"));
    } catch {
      return null;
    }
  }

  initSchema() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS meta (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS batches (
        id TEXT PRIMARY KEY,
        name TEXT UNIQUE NOT NULL,
        subtitle TEXT NOT NULL,
        status TEXT NOT NULL,
        sort_order INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS announcements (
        id TEXT PRIMARY KEY,
        sort_order INTEGER NOT NULL,
        title TEXT NOT NULL,
        summary TEXT NOT NULL,
        category TEXT NOT NULL DEFAULT 'Notice',
        date_label TEXT NOT NULL DEFAULT 'LATEST',
        cta_label TEXT NOT NULL DEFAULT '',
        cta_url TEXT NOT NULL DEFAULT '',
        pinned INTEGER NOT NULL DEFAULT 0,
        active INTEGER NOT NULL DEFAULT 1,
        tone TEXT NOT NULL DEFAULT 'gold',
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS achievements (
        id TEXT PRIMARY KEY,
        sort_order INTEGER NOT NULL,
        tag TEXT NOT NULL,
        date_badge TEXT NOT NULL,
        title TEXT NOT NULL,
        summary TEXT NOT NULL,
        metric TEXT NOT NULL,
        image_src TEXT,
        featured INTEGER NOT NULL DEFAULT 0,
        tone TEXT NOT NULL DEFAULT 'navy'
      );

      CREATE TABLE IF NOT EXISTS magazine_highlights (
        id TEXT PRIMARY KEY,
        sort_order INTEGER NOT NULL,
        tag TEXT NOT NULL,
        badge TEXT NOT NULL,
        title TEXT NOT NULL,
        summary TEXT NOT NULL,
        meta TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS mentors (
        id TEXT PRIMARY KEY,
        sort_order INTEGER NOT NULL,
        name TEXT NOT NULL,
        role TEXT NOT NULL,
        detail TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS members (
        id TEXT PRIMARY KEY,
        sort_order INTEGER NOT NULL,
        name TEXT NOT NULL,
        initials TEXT NOT NULL,
        role TEXT NOT NULL,
        wing TEXT NOT NULL,
        batch TEXT NOT NULL,
        detail TEXT NOT NULL,
        handle TEXT NOT NULL,
        photo_src TEXT,
        accent TEXT NOT NULL DEFAULT 'blue',
        tier TEXT NOT NULL DEFAULT 'member'
      );

      CREATE TABLE IF NOT EXISTS inquiries (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        contact TEXT NOT NULL,
        batch TEXT NOT NULL DEFAULT '',
        topic TEXT NOT NULL,
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'new',
        created_at TEXT NOT NULL
      );
    `);

    // Migrate existing achievements table if created before image_src existed
    const cols = this.db.prepare("PRAGMA table_info(achievements)").all();
    if (!cols.some((c) => c.name === "image_src")) {
      this.db.exec("ALTER TABLE achievements ADD COLUMN image_src TEXT;");
    }
  }

  getMeta(key) {
    const row = this.db.prepare("SELECT value FROM meta WHERE key = ?").get(key);
    return row ? row.value : null;
  }

  setMeta(key, value) {
    this.db
      .prepare(
        "INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
      )
      .run(key, String(value));
  }

  seedIfEmpty() {
    const seededV1 = this.getMeta("seeded_v1");
    if (!seededV1) {
      const raw = this.readSeedFallback();
      if (!raw) throw new Error(`Missing seed JSON at ${this.seedPath}`);
      this.replaceBundle(raw, { skipSync: true });
      this.setMeta("seeded_v1", new Date().toISOString());
      this.setMeta("seeded_announcements_v2", new Date().toISOString());
      return;
    }

    // Upgrade existing DBs cleanly: backfill announcements once if table is still empty
    const seededAnn = this.getMeta("seeded_announcements_v2");
    if (!seededAnn) {
      const count = this.db.prepare("SELECT COUNT(*) AS c FROM announcements").get().c;
      if (count === 0) {
        const raw = this.readSeedFallback();
        if (raw?.announcements?.length) {
          this.replaceAnnouncements(raw.announcements, { skipSync: true });
        }
      }
      this.setMeta("seeded_announcements_v2", new Date().toISOString());
    }
  }

  getBundle() {
    const fallback = this.readSeedFallback() || {};
    const storedSite = JSON.parse(this.getMeta("site_config") || "{}");
    const defaultSite = fallback.siteConfig || {};
    const siteConfig = {
      ...defaultSite,
      ...storedSite,
      sections: deepMergeSections(storedSite.sections, defaultSite.sections),
    };

    const storedEdition = JSON.parse(this.getMeta("magazine_edition") || "{}");
    const edition = {
      ...(fallback.magazine?.edition || {}),
      ...storedEdition,
    };

    const announcements = this.db
      .prepare(
        "SELECT id, title, summary, category, date_label AS dateLabel, cta_label AS ctaLabel, cta_url AS ctaUrl, pinned, active, tone, created_at AS createdAt FROM announcements ORDER BY pinned DESC, sort_order ASC, created_at DESC"
      )
      .all()
      .map((row) => ({
        ...row,
        pinned: Boolean(row.pinned),
        active: Boolean(row.active),
        ...(row.ctaLabel ? { ctaLabel: row.ctaLabel } : {}),
        ...(row.ctaUrl ? { ctaUrl: row.ctaUrl } : {}),
      }))
      .map((row) => {
        if (!row.ctaLabel) delete row.ctaLabel;
        if (!row.ctaUrl) delete row.ctaUrl;
        return row;
      });

    const batches = this.db
      .prepare(
        'SELECT id, name, subtitle, status, sort_order AS "order" FROM batches ORDER BY sort_order ASC, name ASC'
      )
      .all();

    const achievements = this.db
      .prepare(
        "SELECT id, tag, date_badge AS dateBadge, title, summary, metric, image_src AS imageSrc, featured, tone FROM achievements ORDER BY sort_order ASC"
      )
      .all()
      .map((row) => {
        const clean = {
          ...row,
          featured: Boolean(row.featured),
        };
        if (!clean.imageSrc) delete clean.imageSrc;
        return clean;
      });

    const highlights = this.db
      .prepare(
        "SELECT id, tag, badge, title, summary, meta FROM magazine_highlights ORDER BY sort_order ASC"
      )
      .all();

    const mentors = this.db
      .prepare("SELECT id, name, role, detail FROM mentors ORDER BY sort_order ASC")
      .all();

    const members = this.db
      .prepare(
        "SELECT id, name, initials, role, wing, batch, detail, handle, photo_src AS photoSrc, accent, tier FROM members ORDER BY sort_order ASC"
      )
      .all()
      .map((m) => {
        if (!m.photoSrc) delete m.photoSrc;
        return m;
      });

    return {
      siteConfig,
      announcements,
      batches,
      achievements,
      magazine: {
        edition,
        highlights,
      },
      mentors,
      members,
    };
  }

  syncPublicBundle() {
    if (!this.syncPublicJson) return;
    const bundle = this.getBundle();
    const tmpPath = `${this.seedPath}.tmp`;
    fs.mkdirSync(path.dirname(this.seedPath), { recursive: true });
    fs.writeFileSync(tmpPath, JSON.stringify(bundle, null, 2) + "\n", "utf8");
    fs.renameSync(tmpPath, this.seedPath);
  }

  replaceBundle(bundle, { skipSync = false } = {}) {
    this.db.exec("BEGIN;");
    try {
      this.setMeta("site_config", JSON.stringify(bundle.siteConfig || {}));
      this.setMeta(
        "magazine_edition",
        JSON.stringify(bundle.magazine?.edition || {})
      );

      this.db.exec("DELETE FROM announcements;");
      const insertAnn = this.db.prepare(
        "INSERT INTO announcements (id, sort_order, title, summary, category, date_label, cta_label, cta_url, pinned, active, tone, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
      );
      (bundle.announcements || []).forEach((a, idx) => {
        insertAnn.run(
          a.id || makeId("ann"),
          idx + 1,
          String(a.title || "").trim(),
          String(a.summary || "").trim(),
          String(a.category || "Notice").trim(),
          String(a.dateLabel || "LATEST").trim(),
          String(a.ctaLabel || "").trim(),
          String(a.ctaUrl || "").trim(),
          a.pinned ? 1 : 0,
          a.active === false ? 0 : 1,
          ["red", "gold", "blue"].includes(a.tone) ? a.tone : "gold",
          String(a.createdAt || new Date().toISOString())
        );
      });

      this.db.exec("DELETE FROM batches;");
      const insertBatch = this.db.prepare(
        "INSERT INTO batches (id, name, subtitle, status, sort_order) VALUES (?, ?, ?, ?, ?)"
      );
      (bundle.batches || []).forEach((b, idx) => {
        insertBatch.run(
          b.id || makeId("batch"),
          String(b.name || "").trim(),
          String(b.subtitle || "").trim(),
          String(b.status || "Active").trim(),
          Number.isFinite(b.order) ? b.order : idx + 1
        );
      });

      this.db.exec("DELETE FROM achievements;");
      const insertAch = this.db.prepare(
        "INSERT INTO achievements (id, sort_order, tag, date_badge, title, summary, metric, image_src, featured, tone) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
      );
      (bundle.achievements || []).forEach((a, idx) => {
        insertAch.run(
          a.id || makeId("ach"),
          idx + 1,
          String(a.tag || `MILESTONE ${String(idx + 1).padStart(2, "0")}`),
          String(a.dateBadge || "UPDATE"),
          String(a.title || ""),
          String(a.summary || ""),
          String(a.metric || ""),
          a.imageSrc ? String(a.imageSrc) : null,
          a.featured ? 1 : 0,
          ["red", "gold", "navy"].includes(a.tone) ? a.tone : "navy"
        );
      });

      this.db.exec("DELETE FROM magazine_highlights;");
      const insertMag = this.db.prepare(
        "INSERT INTO magazine_highlights (id, sort_order, tag, badge, title, summary, meta) VALUES (?, ?, ?, ?, ?, ?, ?)"
      );
      (bundle.magazine?.highlights || []).forEach((h, idx) => {
        insertMag.run(
          h.id || makeId("mag"),
          idx + 1,
          String(h.tag || `FEATURE ${String(idx + 1).padStart(2, "0")}`),
          String(h.badge || "FEATURE"),
          String(h.title || ""),
          String(h.summary || ""),
          String(h.meta || "")
        );
      });

      this.db.exec("DELETE FROM mentors;");
      const insertMentor = this.db.prepare(
        "INSERT INTO mentors (id, sort_order, name, role, detail) VALUES (?, ?, ?, ?, ?)"
      );
      (bundle.mentors || []).forEach((m, idx) => {
        insertMentor.run(
          m.id || makeId("mentor"),
          idx + 1,
          String(m.name || ""),
          String(m.role || "Faculty Mentor"),
          String(m.detail || "")
        );
      });

      this.db.exec("DELETE FROM members;");
      const insertMem = this.db.prepare(
        "INSERT INTO members (id, sort_order, name, initials, role, wing, batch, detail, handle, photo_src, accent, tier) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
      );
      (bundle.members || []).forEach((m, idx) => {
        insertMem.run(
          m.id || makeId("mem"),
          idx + 1,
          String(m.name || ""),
          String(m.initials || deriveInitials(m.name)),
          String(m.role || "Member"),
          String(m.wing || "Technical & Innovation"),
          String(m.batch || "Batch 2K25"),
          String(m.detail || ""),
          String(m.handle || m.wing || "Oorja"),
          m.photoSrc ? String(m.photoSrc) : null,
          ["red", "gold", "blue"].includes(m.accent) ? m.accent : "blue",
          m.tier === "core" ? "core" : "member"
        );
      });

      this.db.exec("COMMIT;");
    } catch (err) {
      this.db.exec("ROLLBACK;");
      throw err;
    }
    if (!skipSync) this.syncPublicBundle();
    return this.getBundle();
  }

  updateSiteConfig(patch) {
    const current = this.getBundle().siteConfig || {};
    const next = {
      ...current,
      ...patch,
      sections: patch?.sections
        ? deepMergeSections(patch.sections, current.sections)
        : current.sections,
    };
    this.setMeta("site_config", JSON.stringify(next));
    this.syncPublicBundle();
    return this.getBundle().siteConfig;
  }

  replaceAnnouncements(list, { skipSync = false } = {}) {
    this.db.exec("BEGIN;");
    try {
      this.db.exec("DELETE FROM announcements;");
      const insert = this.db.prepare(
        "INSERT INTO announcements (id, sort_order, title, summary, category, date_label, cta_label, cta_url, pinned, active, tone, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
      );
      list.forEach((a, idx) => {
        insert.run(
          a.id || makeId("ann"),
          idx + 1,
          String(a.title || "").trim(),
          String(a.summary || "").trim(),
          String(a.category || "Notice").trim(),
          String(a.dateLabel || "LATEST").trim(),
          String(a.ctaLabel || "").trim(),
          String(a.ctaUrl || "").trim(),
          a.pinned ? 1 : 0,
          a.active === false ? 0 : 1,
          ["red", "gold", "blue"].includes(a.tone) ? a.tone : "gold",
          String(a.createdAt || new Date().toISOString())
        );
      });
      this.db.exec("COMMIT;");
    } catch (err) {
      this.db.exec("ROLLBACK;");
      throw err;
    }
    if (!skipSync) this.syncPublicBundle();
    return this.getBundle().announcements;
  }

  upsertAnnouncement(item) {
    const id = item.id || makeId("ann");
    const existing = this.db.prepare("SELECT * FROM announcements WHERE id = ?").get(id);
    const title = String(item.title ?? existing?.title ?? "").trim();
    if (!title) throw new Error("Announcement title is required");
    const sortOrder =
      existing?.sort_order ??
      this.db.prepare("SELECT COUNT(*) AS c FROM announcements").get().c + 1;

    this.db
      .prepare(
        `INSERT INTO announcements (id, sort_order, title, summary, category, date_label, cta_label, cta_url, pinned, active, tone, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           title = excluded.title,
           summary = excluded.summary,
           category = excluded.category,
           date_label = excluded.date_label,
           cta_label = excluded.cta_label,
           cta_url = excluded.cta_url,
           pinned = excluded.pinned,
           active = excluded.active,
           tone = excluded.tone`
      )
      .run(
        id,
        sortOrder,
        title,
        String(item.summary ?? existing?.summary ?? "").trim(),
        String(item.category ?? existing?.category ?? "Notice").trim(),
        String(item.dateLabel ?? existing?.date_label ?? "LATEST").trim(),
        String(item.ctaLabel ?? existing?.cta_label ?? "").trim(),
        String(item.ctaUrl ?? existing?.cta_url ?? "").trim(),
        item.pinned !== undefined ? (item.pinned ? 1 : 0) : (existing?.pinned ?? 0),
        item.active !== undefined ? (item.active ? 1 : 0) : (existing?.active ?? 1),
        ["red", "gold", "blue"].includes(item.tone)
          ? item.tone
          : existing?.tone || "gold",
        existing?.created_at || new Date().toISOString()
      );
    this.syncPublicBundle();
    return this.getBundle().announcements.find((a) => a.id === id);
  }

  deleteAnnouncement(id) {
    const existing = this.db.prepare("SELECT id FROM announcements WHERE id = ?").get(id);
    if (!existing) return { deleted: false };
    this.db.prepare("DELETE FROM announcements WHERE id = ?").run(id);
    this.syncPublicBundle();
    return { deleted: true, announcements: this.getBundle().announcements };
  }

  replaceBatches(list) {
    const oldRows = this.db.prepare("SELECT id, name FROM batches").all();
    const oldById = new Map(oldRows.map((r) => [r.id, r.name]));

    this.db.exec("BEGIN;");
    try {
      const updateBatchMembers = this.db.prepare(
        "UPDATE members SET batch = ? WHERE batch = ?"
      );
      for (const b of list) {
        const oldName = b.id ? oldById.get(b.id) : null;
        if (oldName && b.name && oldName !== b.name.trim()) {
          updateBatchMembers.run(b.name.trim(), oldName);
        }
      }

      this.db.exec("DELETE FROM batches;");
      const insert = this.db.prepare(
        "INSERT INTO batches (id, name, subtitle, status, sort_order) VALUES (?, ?, ?, ?, ?)"
      );
      list.forEach((b, idx) => {
        insert.run(
          b.id || makeId("batch"),
          String(b.name || "").trim(),
          String(b.subtitle || "").trim(),
          String(b.status || "Active").trim(),
          Number.isFinite(b.order) ? b.order : idx + 1
        );
      });
      this.db.exec("COMMIT;");
    } catch (err) {
      this.db.exec("ROLLBACK;");
      throw err;
    }
    this.syncPublicBundle();
    return this.getBundle().batches;
  }

  upsertBatch(batch) {
    const id = batch.id || makeId("batch");
    const existing = this.db.prepare("SELECT * FROM batches WHERE id = ?").get(id);
    const nextName = String(batch.name || existing?.name || "").trim();
    if (!nextName) throw new Error("Batch name is required");

    this.db.exec("BEGIN;");
    try {
      if (existing && existing.name !== nextName) {
        this.db
          .prepare("UPDATE members SET batch = ? WHERE batch = ?")
          .run(nextName, existing.name);
      }
      const nextOrder = Number.isFinite(batch.order)
        ? batch.order
        : existing?.sort_order ??
          this.db.prepare("SELECT COUNT(*) AS c FROM batches").get().c + 1;
      this.db
        .prepare(
          `INSERT INTO batches (id, name, subtitle, status, sort_order)
           VALUES (?, ?, ?, ?, ?)
           ON CONFLICT(id) DO UPDATE SET
             name = excluded.name,
             subtitle = excluded.subtitle,
             status = excluded.status,
             sort_order = excluded.sort_order`
        )
        .run(
          id,
          nextName,
          String(batch.subtitle ?? existing?.subtitle ?? ""),
          String(batch.status ?? existing?.status ?? "Active"),
          nextOrder
        );
      this.db.exec("COMMIT;");
    } catch (err) {
      this.db.exec("ROLLBACK;");
      throw err;
    }
    this.syncPublicBundle();
    return this.getBundle().batches;
  }

  deleteBatch(id) {
    const target = this.db.prepare("SELECT * FROM batches WHERE id = ?").get(id);
    if (!target) return { deleted: false };
    this.db.prepare("DELETE FROM batches WHERE id = ?").run(id);
    this.syncPublicBundle();
    return { deleted: true, batches: this.getBundle().batches };
  }

  replaceAchievements(list) {
    this.db.exec("BEGIN;");
    try {
      this.db.exec("DELETE FROM achievements;");
      const insert = this.db.prepare(
        "INSERT INTO achievements (id, sort_order, tag, date_badge, title, summary, metric, image_src, featured, tone) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
      );
      list.forEach((a, idx) => {
        insert.run(
          a.id || makeId("ach"),
          idx + 1,
          String(a.tag || `MILESTONE ${String(idx + 1).padStart(2, "0")}`),
          String(a.dateBadge || "MILESTONE"),
          String(a.title || ""),
          String(a.summary || ""),
          String(a.metric || ""),
          a.imageSrc ? String(a.imageSrc) : null,
          a.featured ? 1 : 0,
          ["red", "gold", "navy"].includes(a.tone) ? a.tone : "navy"
        );
      });
      this.db.exec("COMMIT;");
    } catch (err) {
      this.db.exec("ROLLBACK;");
      throw err;
    }
    this.syncPublicBundle();
    return this.getBundle().achievements;
  }

  updateMagazine(payload) {
    this.db.exec("BEGIN;");
    try {
      if (payload.edition) {
        const prev = JSON.parse(this.getMeta("magazine_edition") || "{}");
        const merged = { ...prev, ...payload.edition };
        if (!merged.pdfUrl) {
          delete merged.pdfUrl;
          delete merged.pdfName;
          delete merged.pdfSizeBytes;
        }
        this.setMeta("magazine_edition", JSON.stringify(merged));
      }
      if (Array.isArray(payload.highlights)) {
        this.db.exec("DELETE FROM magazine_highlights;");
        const insert = this.db.prepare(
          "INSERT INTO magazine_highlights (id, sort_order, tag, badge, title, summary, meta) VALUES (?, ?, ?, ?, ?, ?, ?)"
        );
        payload.highlights.forEach((h, idx) => {
          insert.run(
            h.id || makeId("mag"),
            idx + 1,
            String(h.tag || `FEATURE ${String(idx + 1).padStart(2, "0")}`),
            String(h.badge || "FEATURE"),
            String(h.title || ""),
            String(h.summary || ""),
            String(h.meta || "")
          );
        });
      }
      this.db.exec("COMMIT;");
    } catch (err) {
      this.db.exec("ROLLBACK;");
      throw err;
    }
    this.syncPublicBundle();
    return this.getBundle().magazine;
  }

  replaceMentors(list) {
    this.db.exec("BEGIN;");
    try {
      this.db.exec("DELETE FROM mentors;");
      const insert = this.db.prepare(
        "INSERT INTO mentors (id, sort_order, name, role, detail) VALUES (?, ?, ?, ?, ?)"
      );
      list.forEach((m, idx) => {
        insert.run(
          m.id || makeId("mentor"),
          idx + 1,
          String(m.name || ""),
          String(m.role || "Faculty Mentor"),
          String(m.detail || "")
        );
      });
      this.db.exec("COMMIT;");
    } catch (err) {
      this.db.exec("ROLLBACK;");
      throw err;
    }
    this.syncPublicBundle();
    return this.getBundle().mentors;
  }

  replaceMembers(list) {
    this.db.exec("BEGIN;");
    try {
      this.db.exec("DELETE FROM members;");
      const insert = this.db.prepare(
        "INSERT INTO members (id, sort_order, name, initials, role, wing, batch, detail, handle, photo_src, accent, tier) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
      );
      list.forEach((m, idx) => {
        insert.run(
          m.id || makeId("mem"),
          idx + 1,
          String(m.name || ""),
          String(m.initials || deriveInitials(m.name)),
          String(m.role || "Member"),
          String(m.wing || "Technical & Innovation"),
          String(m.batch || "Batch 2K25"),
          String(m.detail || ""),
          String(m.handle || m.wing || "Oorja"),
          m.photoSrc ? String(m.photoSrc) : null,
          ["red", "gold", "blue"].includes(m.accent) ? m.accent : "blue",
          m.tier === "core" ? "core" : "member"
        );
      });
      this.db.exec("COMMIT;");
    } catch (err) {
      this.db.exec("ROLLBACK;");
      throw err;
    }
    this.syncPublicBundle();
    return this.getBundle().members;
  }

  upsertMember(member) {
    const id = member.id || makeId("mem");
    const existing = this.db.prepare("SELECT * FROM members WHERE id = ?").get(id);
    const name = String(member.name ?? existing?.name ?? "").trim();
    if (!name) throw new Error("Member name is required");
    const sortOrder =
      existing?.sort_order ??
      this.db.prepare("SELECT COUNT(*) AS c FROM members").get().c + 1;

    this.db
      .prepare(
        `INSERT INTO members (id, sort_order, name, initials, role, wing, batch, detail, handle, photo_src, accent, tier)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           name = excluded.name,
           initials = excluded.initials,
           role = excluded.role,
           wing = excluded.wing,
           batch = excluded.batch,
           detail = excluded.detail,
           handle = excluded.handle,
           photo_src = excluded.photo_src,
           accent = excluded.accent,
           tier = excluded.tier`
      )
      .run(
        id,
        sortOrder,
        name,
        String(member.initials || deriveInitials(name)),
        String(member.role ?? existing?.role ?? "Member"),
        String(member.wing ?? existing?.wing ?? "Technical & Innovation"),
        String(member.batch ?? existing?.batch ?? "Batch 2K25"),
        String(member.detail ?? existing?.detail ?? ""),
        String(member.handle ?? existing?.handle ?? "Oorja"),
        member.photoSrc === null
          ? null
          : member.photoSrc !== undefined
            ? String(member.photoSrc)
            : existing?.photo_src ?? null,
        ["red", "gold", "blue"].includes(member.accent)
          ? member.accent
          : existing?.accent || "blue",
        member.tier === "core"
          ? "core"
          : member.tier === "member"
            ? "member"
            : existing?.tier || "member"
      );

    this.syncPublicBundle();
    return this.getBundle().members.find((m) => m.id === id);
  }

  deleteMember(id) {
    const existing = this.db.prepare("SELECT id FROM members WHERE id = ?").get(id);
    if (!existing) return { deleted: false };
    this.db.prepare("DELETE FROM members WHERE id = ?").run(id);
    this.syncPublicBundle();
    return { deleted: true, members: this.getBundle().members };
  }

  listInquiries() {
    return this.db
      .prepare(
        "SELECT id, name, contact, batch, topic, message, status, created_at AS createdAt FROM inquiries ORDER BY created_at DESC"
      )
      .all();
  }

  createInquiry({ name, contact, batch = "", topic = "General Inquiry", message }) {
    const cleanName = String(name || "").trim();
    const cleanContact = String(contact || "").trim();
    const cleanMessage = String(message || "").trim();
    if (cleanName.length < 2 || cleanContact.length < 3 || cleanMessage.length < 5) {
      throw Object.assign(
        new Error("Please provide your name, contact detail, and a brief message."),
        { statusCode: 400 }
      );
    }
    const id = makeId("inq");
    const createdAt = new Date().toISOString();
    this.db
      .prepare(
        "INSERT INTO inquiries (id, name, contact, batch, topic, message, status, created_at) VALUES (?, ?, ?, ?, ?, ?, 'new', ?)"
      )
      .run(
        id,
        cleanName.slice(0, 80),
        cleanContact.slice(0, 120),
        String(batch || "").trim().slice(0, 40),
        String(topic || "General Inquiry").trim().slice(0, 60),
        cleanMessage.slice(0, 1200),
        createdAt
      );
    return this.db
      .prepare(
        "SELECT id, name, contact, batch, topic, message, status, created_at AS createdAt FROM inquiries WHERE id = ?"
      )
      .get(id);
  }

  updateInquiryStatus(id, status) {
    const existing = this.db.prepare("SELECT id FROM inquiries WHERE id = ?").get(id);
    if (!existing) return null;
    const normalized = status === "reviewed" ? "reviewed" : "new";
    this.db
      .prepare("UPDATE inquiries SET status = ? WHERE id = ?")
      .run(normalized, id);
    return this.db
      .prepare(
        "SELECT id, name, contact, batch, topic, message, status, created_at AS createdAt FROM inquiries WHERE id = ?"
      )
      .get(id);
  }

  deleteInquiry(id) {
    const existing = this.db.prepare("SELECT id FROM inquiries WHERE id = ?").get(id);
    if (!existing) return { deleted: false };
    this.db.prepare("DELETE FROM inquiries WHERE id = ?").run(id);
    return { deleted: true, inquiries: this.listInquiries() };
  }

  close() {
    this.db.close();
  }
}

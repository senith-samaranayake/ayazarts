import { timingSafeEqual } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";
import express from "express";
import { z } from "zod";

const serverDir = dirname(fileURLToPath(import.meta.url));
const dataDir = join(serverDir, "data");
mkdirSync(dataDir, { recursive: true });

const PORT = Number(process.env.PORT ?? 4000);
const HOST = process.env.HOST ?? "127.0.0.1";
const ADMIN_TOKEN = process.env.ADMIN_TOKEN ?? "";
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_MESSAGES = 10;

const db = new DatabaseSync(join(dataDir, "inquiries.db"));
db.exec(`
  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL CHECK (kind IN ('artwork', 'commission', 'contact')),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    artwork_slug TEXT,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  )
`);

const insertInquiry = db.prepare(
  "INSERT INTO inquiries (kind, name, email, message, artwork_slug) VALUES (?, ?, ?, ?, ?)",
);
const selectRecentInquiries = db.prepare(`
  SELECT id, kind, name, email, message, artwork_slug AS artworkSlug, created_at AS createdAt
  FROM inquiries
  ORDER BY id DESC
  LIMIT ?
`);

const inquirySchema = z
  .object({
    kind: z.enum(["artwork", "commission", "contact"]),
    name: z.string().trim().min(2, "Please enter your name.").max(120),
    email: z.email("Please enter a valid email address.").max(254),
    message: z.string().trim().min(10, "Please write at least 10 characters.").max(2000),
    artworkSlug: z.string().trim().min(1).max(120).optional(),
    website: z.string().optional(),
  })
  .refine((input) => input.kind !== "artwork" || Boolean(input.artworkSlug), {
    message: "An artwork inquiry needs an artwork.",
    path: ["artworkSlug"],
  });

const messageHits = new Map();

function isRateLimited(clientKey, now = Date.now()) {
  const entry = messageHits.get(clientKey);
  if (!entry || entry.resetAt <= now) {
    messageHits.set(clientKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX_MESSAGES;
}

function clientKeyFor(req) {
  const forwarded = req.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || req.ip || "unknown";
}

function isAuthorizedAdmin(authorization) {
  if (!ADMIN_TOKEN || typeof authorization !== "string") return false;
  const expected = Buffer.from(`Bearer ${ADMIN_TOKEN}`);
  const received = Buffer.from(authorization);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/inquiries", (req, res) => {
  if (isRateLimited(clientKeyFor(req))) {
    res.status(429).json({ error: "Too many messages. Please try again later." });
    return;
  }

  const parsed = inquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "Please check the highlighted fields.",
      issues: parsed.error.issues.map((issue) => ({
        field: issue.path.join(".") || "form",
        message: issue.message,
      })),
    });
    return;
  }

  const { kind, name, email, message, artworkSlug, website } = parsed.data;

  // Bots fill the hidden honeypot field; accept silently without storing.
  if (website) {
    res.status(201).json({ received: true });
    return;
  }

  const result = insertInquiry.run(kind, name, email, message, artworkSlug ?? null);
  res.status(201).json({ received: true, id: Number(result.lastInsertRowid) });
});

app.get("/api/inquiries", (req, res) => {
  if (!ADMIN_TOKEN) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  if (!isAuthorizedAdmin(req.get("authorization"))) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const requestedLimit = Number(req.query.limit);
  const limit = Number.isInteger(requestedLimit) && requestedLimit > 0 ? Math.min(requestedLimit, 200) : 50;
  res.json({ inquiries: selectRecentInquiries.all(limit) });
});

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Express identifies error middleware by its four-argument signature, so `next` must stay even though it is unused.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((error, _req, res, _next) => {
  if (error.type === "entity.parse.failed" || error.type === "entity.too.large") {
    res.status(error.status ?? 400).json({ error: "The request body is invalid or too large." });
    return;
  }
  console.error("[api] unexpected error", error);
  res.status(500).json({ error: "Something went wrong. Please try again." });
});

const server = app.listen(PORT, HOST, () => {
  console.log(`[api] listening on http://${HOST}:${PORT}`);
});

const pruneTimer = setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of messageHits) {
    if (entry.resetAt <= now) messageHits.delete(key);
  }
}, RATE_LIMIT_WINDOW_MS);
pruneTimer.unref();

function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

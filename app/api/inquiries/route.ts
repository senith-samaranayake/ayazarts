import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_MESSAGES = 10;
const MAX_BODY_BYTES = 16 * 1024;

type InquiryKind = "artwork" | "commission" | "contact";

type StoredInquiry = {
  id: number;
  kind: InquiryKind;
  name: string;
  email: string;
  message: string;
  artworkSlug: string | null;
  createdAt: string;
};

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const globalStore = globalThis as typeof globalThis & {
  __ayazInquiries?: StoredInquiry[];
  __ayazInquirySeq?: number;
  __ayazRateLimits?: Map<string, RateLimitEntry>;
};

const inquiries = (globalStore.__ayazInquiries ??= []);
const messageHits = (globalStore.__ayazRateLimits ??= new Map<string, RateLimitEntry>());

function nextInquiryId(): number {
  globalStore.__ayazInquirySeq = (globalStore.__ayazInquirySeq ?? 0) + 1;
  return globalStore.__ayazInquirySeq;
}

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

function isRateLimited(clientKey: string, now = Date.now()): boolean {
  for (const [key, entry] of messageHits) {
    if (entry.resetAt <= now) messageHits.delete(key);
  }
  const entry = messageHits.get(clientKey);
  if (!entry || entry.resetAt <= now) {
    messageHits.set(clientKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX_MESSAGES;
}

function clientKeyFor(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

function isAuthorizedAdmin(authorization: string | null): boolean {
  const adminToken = process.env.ADMIN_TOKEN ?? "";
  if (!adminToken || typeof authorization !== "string") return false;
  const expected = Buffer.from(`Bearer ${adminToken}`);
  const received = Buffer.from(authorization);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

export async function POST(req: NextRequest) {
  if (isRateLimited(clientKeyFor(req))) {
    return NextResponse.json(
      { error: "Too many messages. Please try again later." },
      { status: 429 },
    );
  }

  let rawText: string;
  try {
    rawText = await req.text();
  } catch {
    return NextResponse.json(
      { error: "The request body is invalid or too large." },
      { status: 400 },
    );
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "The request body is invalid or too large." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = rawText ? JSON.parse(rawText) : {};
  } catch {
    return NextResponse.json(
      { error: "The request body is invalid or too large." },
      { status: 400 },
    );
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted fields.",
        issues: parsed.error.issues.map((issue) => ({
          field: issue.path.join(".") || "form",
          message: issue.message,
        })),
      },
      { status: 400 },
    );
  }

  const { kind, name, email, message, artworkSlug, website } = parsed.data;

  // Bots fill the hidden honeypot field; accept silently without storing.
  if (website) {
    return NextResponse.json({ received: true }, { status: 201 });
  }

  const record: StoredInquiry = {
    id: nextInquiryId(),
    kind,
    name,
    email,
    message,
    artworkSlug: artworkSlug ?? null,
    createdAt: new Date().toISOString(),
  };
  inquiries.unshift(record);

  return NextResponse.json({ received: true, id: record.id }, { status: 201 });
}

export async function GET(req: NextRequest) {
  if (!process.env.ADMIN_TOKEN) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (!isAuthorizedAdmin(req.headers.get("authorization"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const requestedLimit = Number(req.nextUrl.searchParams.get("limit"));
  const limit = Number.isInteger(requestedLimit) && requestedLimit > 0 ? Math.min(requestedLimit, 200) : 50;
  return NextResponse.json({ inquiries: inquiries.slice(0, limit) });
}

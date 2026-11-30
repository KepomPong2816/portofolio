import crypto from "node:crypto";
import { cookies } from "next/headers";

export const CMS_COOKIE_NAME = "__Host_portal_session";
const DEV_FALLBACK_COOKIE = "portal_session";

function getCookieName(): string {
  return process.env.NODE_ENV === "production" ? CMS_COOKIE_NAME : DEV_FALLBACK_COOKIE;
}

function getAccessKey(): string {
  return process.env.CMS_ACCESS_KEY || "obi-portal-2026-secret";
}

function getSessionSecret(): string {
  return process.env.CMS_SESSION_SECRET || "obi-session-hmac-secret-change-in-prod";
}

export function verifyAccessKey(candidate: string): boolean {
  const expected = getAccessKey();
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createSessionToken(): string {
  const issuedAt = Date.now().toString();
  const nonce = crypto.randomBytes(16).toString("hex");
  const payload = `${issuedAt}.${nonce}`;
  const sig = crypto.createHmac("sha256", getSessionSecret()).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [issuedAtStr, nonce, sig] = parts;
  const issuedAt = Number(issuedAtStr);
  if (!Number.isFinite(issuedAt)) return false;
  // Expire after 12 hours
  if (Date.now() - issuedAt > 12 * 60 * 60 * 1000) return false;

  const payload = `${issuedAtStr}.${nonce}`;
  const expectedSig = crypto.createHmac("sha256", getSessionSecret()).update(payload).digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isCmsAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(getCookieName())?.value;
  return verifySessionToken(token);
}

export function getCmsCookieOptions() {
  return {
    name: getCookieName(),
    httpOnly: true,
    sameSite: "strict" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  };
}

import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";

function base64url(input: Buffer | string) {
  const b = Buffer.isBuffer(input) ? input : Buffer.from(input);
  return b.toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function base64urlDecode(s: string) {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  const pad = s.length % 4;
  if (pad) s += "=".repeat(4 - pad);
  return Buffer.from(s, "base64");
}

function sign(payload: string, secret: string) {
  const h = crypto.createHmac("sha256", secret).update(payload).digest();
  return base64url(h);
}

export type AdminSession = { iat: number; v: 1 };

export function issueAdminToken(secret: string): string {
  const payloadObj: AdminSession = { iat: Date.now(), v: 1 };
  const payload = base64url(JSON.stringify(payloadObj));
  const sig = sign(payload, secret);
  return `${payload}.${sig}`;
}

export function verifyAdminToken(token: string, secret: string): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expected = sign(payload, secret);
  if (sig.length !== expected.length) return false;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;

  try {
    const obj = JSON.parse(base64urlDecode(payload).toString("utf-8")) as AdminSession;
    return obj?.v === 1 && typeof obj.iat === "number";
  } catch {
    return false;
  }
}

export function setAdminCookie(token: string) {
  cookies().set(COOKIE_NAME, token, { httpOnly: true, sameSite: "lax", path: "/", secure: false });
}

export function clearAdminCookie() {
  cookies().set(COOKIE_NAME, "", { httpOnly: true, path: "/", maxAge: 0 });
}

export function getAdminCookie(): string {
  return cookies().get(COOKIE_NAME)?.value || "";
}

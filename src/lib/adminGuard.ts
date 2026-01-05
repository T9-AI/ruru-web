import { getAdminCookie, verifyAdminToken } from "@/src/lib/adminAuth";

export function requireAdmin(): { ok: true } | { ok: false; error: string } {
  const secret = process.env.ADMIN_SECRET || "dev_secret_change_me";
  const token = getAdminCookie();
  const ok = verifyAdminToken(token, secret);
  if (!ok) return { ok: false, error: "unauthorized" };
  return { ok: true };
}

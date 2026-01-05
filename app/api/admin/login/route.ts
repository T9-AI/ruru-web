import { NextResponse } from "next/server";
import { issueAdminToken, setAdminCookie } from "@/src/lib/adminAuth";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const password = String((body as any).password || "");

  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
  const secret = process.env.ADMIN_SECRET || "dev_secret_change_me";

  if (!password || password !== ADMIN_PASSWORD) {
    return NextResponse.json({ ok: false, error: "invalid_password" }, { status: 401 });
  }

  const token = issueAdminToken(secret);
  setAdminCookie(token);

  return NextResponse.json({ ok: true });
}

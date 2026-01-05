import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const phone = String(body.phone || "").trim();
  const password = String(body.password || "");
  if (!phone || !password) return NextResponse.json({ ok: false, error: "missing" }, { status: 400 });

  // Mock: accept any password
  return NextResponse.json({ ok: true, token: "demo_token", user: { phone } });
}

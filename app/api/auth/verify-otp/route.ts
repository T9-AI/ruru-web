import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const phone = String(body.phone || "").trim();
  const code = String(body.code || "").trim();
  if (!phone || !code) return NextResponse.json({ ok: false, error: "missing" }, { status: 400 });

  // Mock: accept any 4-6 digits
  return NextResponse.json({ ok: true, token: "demo_token", user: { phone } });
}

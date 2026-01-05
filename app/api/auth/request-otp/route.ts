import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const phone = String(body.phone || "").trim();
  if (!phone) return NextResponse.json({ ok: false, error: "phone_required" }, { status: 400 });

  // Mock OTP
  return NextResponse.json({ ok: true, message: "otp_sent_demo", code_demo: "123456" });
}

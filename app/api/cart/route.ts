import { NextResponse } from "next/server";

// Demo-only endpoint. Client uses localStorage, this exists for future wiring.
export async function GET() {
  return NextResponse.json({ ok: true, cart: [] });
}

export async function POST() {
  return NextResponse.json({ ok: true });
}

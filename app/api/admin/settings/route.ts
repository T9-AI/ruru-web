import { NextResponse } from "next/server";
import { requireAdmin } from "@/src/lib/adminGuard";
import { readJson, writeJson } from "@/src/lib/jsondb";

const FILE = "settings.json";

export async function GET() {
  const guard = requireAdmin();
  if (!guard.ok) return NextResponse.json({ ok: false, error: guard.error }, { status: 401 });

  const settings = readJson<any>(FILE, {});
  return NextResponse.json({ ok: true, settings });
}

export async function PUT(req: Request) {
  const guard = requireAdmin();
  if (!guard.ok) return NextResponse.json({ ok: false, error: guard.error }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  writeJson(FILE, body);
  return NextResponse.json({ ok: true, settings: body });
}

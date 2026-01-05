import { NextResponse } from "next/server";
import { requireAdmin } from "@/src/lib/adminGuard";
import { readJson } from "@/src/lib/jsondb";

const FILE = "orders.json";

export async function GET() {
  const guard = requireAdmin();
  if (!guard.ok) return NextResponse.json({ ok: false, error: guard.error }, { status: 401 });

  const orders = readJson<any[]>(FILE, []);
  return NextResponse.json({ ok: true, orders });
}

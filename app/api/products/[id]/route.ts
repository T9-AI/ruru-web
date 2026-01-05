import { NextResponse } from "next/server";
import { getProductById } from "@/src/lib/data";

export async function GET(_req: Request, ctx: { params: { id: string } }) {
  const p = getProductById(ctx.params.id);
  if (!p) return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true, product: p });
}

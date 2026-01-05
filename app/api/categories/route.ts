import { NextResponse } from "next/server";
import { getCategories } from "@/src/lib/data";

export async function GET() {
  return NextResponse.json({ ok: true, categories: getCategories() });
}

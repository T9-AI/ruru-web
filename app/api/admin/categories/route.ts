import { NextResponse } from "next/server";
import { requireAdmin } from "@/src/lib/adminGuard";
import { readJson, writeJson, safeId } from "@/src/lib/jsondb";
import type { CategoryNode } from "@/src/types";

const FILE = "categories.json";

export async function GET() {
  const guard = requireAdmin();
  if (!guard.ok) return NextResponse.json({ ok: false, error: guard.error }, { status: 401 });

  const categories = readJson<CategoryNode[]>(FILE, []);
  return NextResponse.json({ ok: true, categories });
}

export async function POST(req: Request) {
  const guard = requireAdmin();
  if (!guard.ok) return NextResponse.json({ ok: false, error: guard.error }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const categories = readJson<CategoryNode[]>(FILE, []);

  const id = String((body as any).id || "").trim() || safeId("cat-");
  const node: CategoryNode = {
    id,
    name_ar: String((body as any).name_ar || ""),
    name_en: String((body as any).name_en || ""),
    children: Array.isArray((body as any).children)
      ? (body as any).children
          .filter((x: any) => x && x.id)
          .map((x: any) => ({ id: String(x.id), name_ar: String(x.name_ar || ""), name_en: String(x.name_en || "") }))
      : [],
  };

  categories.push(node);
  writeJson(FILE, categories);
  return NextResponse.json({ ok: true, category: node });
}

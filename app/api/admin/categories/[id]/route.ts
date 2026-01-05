import { NextResponse } from "next/server";
import { requireAdmin } from "@/src/lib/adminGuard";
import { readJson, writeJson } from "@/src/lib/jsondb";
import type { CategoryNode } from "@/src/types";

const FILE = "categories.json";

export async function PUT(req: Request, ctx: { params: { id: string } }) {
  const guard = requireAdmin();
  if (!guard.ok) return NextResponse.json({ ok: false, error: guard.error }, { status: 401 });

  const id = ctx.params.id;
  const body = await req.json().catch(() => ({}));
  const categories = readJson<CategoryNode[]>(FILE, []);
  const idx = categories.findIndex((c) => c.id === id);
  if (idx < 0) return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });

  const node: CategoryNode = {
    id,
    name_ar: String((body as any).name_ar || categories[idx].name_ar),
    name_en: String((body as any).name_en || categories[idx].name_en),
    children: Array.isArray((body as any).children)
      ? (body as any).children
          .filter((x: any) => x && x.id)
          .map((x: any) => ({ id: String(x.id), name_ar: String(x.name_ar || ""), name_en: String(x.name_en || "") }))
      : categories[idx].children,
  };

  categories[idx] = node;
  writeJson(FILE, categories);
  return NextResponse.json({ ok: true, category: node });
}

export async function DELETE(_req: Request, ctx: { params: { id: string } }) {
  const guard = requireAdmin();
  if (!guard.ok) return NextResponse.json({ ok: false, error: guard.error }, { status: 401 });

  const id = ctx.params.id;
  const categories = readJson<CategoryNode[]>(FILE, []);
  writeJson(FILE, categories.filter((c) => c.id !== id));
  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { clearAdminCookie } from "@/src/lib/adminAuth";

export async function POST(req: Request, ctx: { params: { locale: "ar" | "en" } }) {
  clearAdminCookie();
  const url = new URL(req.url);
  const locale = ctx.params.locale || "ar";
  return NextResponse.redirect(new URL(`/${locale}/admin/login`, url));
}

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function hasAdminSession(req: NextRequest) {
  return Boolean(req.cookies.get("admin_session")?.value);
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname.startsWith("/favicon")) {
    return NextResponse.next();
  }

  if (pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/ar";
    return NextResponse.redirect(url);
  }

  const parts = pathname.split("/").filter(Boolean);
  const locale = parts[0];

  if (locale !== "ar" && locale !== "en") {
    const url = req.nextUrl.clone();
    url.pathname = `/ar${pathname}`;
    return NextResponse.redirect(url);
  }

  const isAdmin = parts[1] === "admin";
  const isLogin = isAdmin && parts[2] === "login";
  const isLogout = isAdmin && parts[2] === "logout";

  if (isAdmin && !isLogin && !isLogout) {
    if (!hasAdminSession(req)) {
      const url = req.nextUrl.clone();
      url.pathname = `/${locale}/admin/login`;
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
};

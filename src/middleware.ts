import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const secretPath = (process.env.ADMIN_PATH || "").replace(/^\/|\/$/g, "");
  const path = request.nextUrl.pathname;

  if (!secretPath || secretPath === "admin" || secretPath.includes("/")) {
    if (path.startsWith("/admin"))
      return new NextResponse(null, { status: 404 });
    return NextResponse.next();
  }

  if (path === `/${secretPath}` || path.startsWith(`/${secretPath}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = path.replace(`/${secretPath}`, "/admin");
    return NextResponse.rewrite(url);
  }

  if (path === "/admin" || path.startsWith("/admin/"))
    return new NextResponse(null, { status: 404 });
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};

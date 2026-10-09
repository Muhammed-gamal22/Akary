import { NextRequest, NextResponse } from "next/server";


const PUBLIC_TO_PRIVATE: Record<string, string> = {
  "": "app/home",
  properties: "app/properties",
  projects: "app/projects",
  about: "app/about",
  contact: "app/contact",
};


const AUTH_ROUTES = new Set(["login", "signup"]);

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get("token")?.value;
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return NextResponse.next();
  const companyId = segments[0];
  const restPath = segments.slice(1).join("/");
  const isPrivateRoute = restPath === "app" || restPath.startsWith("app/");

  if (isPrivateRoute && !token) {
    const loginUrl = new URL(`/${companyId}/login`, req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }
  const topSegment = segments[1] ?? "";
  if (AUTH_ROUTES.has(topSegment) && token) {
    return NextResponse.redirect(new URL(`/${companyId}/app/home`, req.url));
  }
  if (token && !isPrivateRoute && !AUTH_ROUTES.has(topSegment)) {
    const privateEquivalent = PUBLIC_TO_PRIVATE[topSegment];
    if (privateEquivalent !== undefined) {
      return NextResponse.redirect(
        new URL(`/${companyId}/${privateEquivalent}`, req.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|api/).*)",
  ],
};

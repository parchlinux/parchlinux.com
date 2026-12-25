import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const localize = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const directory = pathname.match(/^(?:\/(en|fa))?\/directory(?=\/|$)/);
  if (!directory) return localize(request);

  const [base, locale] = directory;
  const remainder = pathname.slice(base.length);
  const isFolder = pathname.endsWith("/") || remainder.split("/").length <= 2;
  if (!locale) {
    const response = localize(request);
    const location = response.headers.get("Location");
    if (location && isFolder) {
      const localized = new URL(location, request.url);
      if (!localized.pathname.endsWith("/")) localized.pathname += "/";
      response.headers.set("Location", localized.toString());
    }
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }

  const destination = new URL(request.url);
  if (!pathname.endsWith("/") && isFolder) {
    destination.pathname += "/";
    return NextResponse.redirect(destination, 308);
  }
  if (!pathname.endsWith("/")) {
    destination.pathname = `/directory-object/${locale}${remainder}`;
    return NextResponse.rewrite(destination);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!(?:en/|fa/)?directory(?:/|$)|directory-object(?:/|$)|api|trpc|_next|_vercel|.*\\..*).*)",
    "/directory/:path*",
    "/en/directory/:path*",
    "/fa/directory/:path*",
  ],
};

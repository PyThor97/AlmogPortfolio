import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

/**
 * Sends `/anything` to `/<locale>/anything`, picking Hebrew for visitors
 * whose browser asks for it and English for everyone else.
 */
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const alreadyLocalised = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (alreadyLocalised) return;

  const acceptLanguage = request.headers.get("accept-language") ?? "";
  const locale = /(^|[,\s])he\b/i.test(acceptLanguage) ? "he" : defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Everything except Next internals, API routes and files with an extension.
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};

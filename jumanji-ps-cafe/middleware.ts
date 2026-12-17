import createIntlMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { locales, defaultLocale } from "./i18n";
import { updateSession } from "./lib/supabase/middleware";

const intlMiddleware = createIntlMiddleware({
  locales,
  defaultLocale,
  localePrefix: "always",
});

// Route prefixes (locale-stripped) that require a signed-in user.
const PROTECTED_PREFIXES = ["/profile", "/admin"];

export async function middleware(request: NextRequest) {
  // 1. Resolve locale routing (adds/validates the /en or /ar prefix)
  const intlResponse = intlMiddleware(request);
  const response = intlResponse ?? NextResponse.next();

  // 2. Refresh the Supabase auth session on the resulting response
  const { response: sessionResponse, user } = await updateSession(request, response);

  // 3. Gate protected routes — locale prefix is always present (e.g. /en/profile)
  const pathWithoutLocale = request.nextUrl.pathname.replace(/^\/(en|ar)/, "") || "/";
  const isProtected = PROTECTED_PREFIXES.some((prefix) => pathWithoutLocale.startsWith(prefix));

  if (isProtected && !user) {
    const locale = request.nextUrl.pathname.split("/")[1] || defaultLocale;
    const loginUrl = new URL(`/${locale}/login`, request.url);
    loginUrl.searchParams.set("next", pathWithoutLocale);
    return NextResponse.redirect(loginUrl);
  }

  return sessionResponse;
}

export const config = {
  matcher: [
    // Skip static files, images, and API internals
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};

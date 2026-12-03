import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware({
  ...routing,
  // hreflang is generated from page metadata, not from a response Link header.
  alternateLinks: false,
});

export const config = {
  // Skip API routes, Next internals and any path with a file extension
  // (robots.txt, sitemap.xml, images, fonts, favicon).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};

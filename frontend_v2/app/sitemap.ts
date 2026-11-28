import type { MetadataRoute } from "next";

const SITE_URL = "https://www.medvoxa.com";

const PUBLIC_ROUTES = [
  "/",
  "/company",
  "/services",
  "/providers",
  "/pricing",
  "/solutions",
  "/solutions/intelligent-claims",
  "/solutions/rcm-automation",
  "/specialties",
  "/founding",
  "/contact",
  "/security",
  "/careers",
  "/careers/flexible-work",
  "/medical-billing-services",
  "/denial-management",
  "/claim-scrubbing",
  "/rcm-for-independent-practices",
  "/hipaa-and-medical-billing",
  "/privacy",
  "/terms",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route === "/" ? "" : route}`,
  }));
}

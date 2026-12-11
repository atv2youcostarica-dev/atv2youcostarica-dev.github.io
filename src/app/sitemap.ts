import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { legalDocs } from "@/config/navigation";
import { getModelSlugs } from "@/lib/fleet/catalog";
import { absoluteUrl } from "@/lib/seo";

type Href = Parameters<typeof absoluteUrl>[1];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const hrefs: Href[] = [
    "/",
    "/fleet",
    "/how-it-works",
    "/explore-nosara",
    "/faqs",
    "/about",
    "/contact",
    ...getModelSlugs().map((slug) => ({ pathname: "/fleet/[slug]" as const, params: { slug } })),
    ...legalDocs.map((doc) => ({ pathname: "/legal/[doc]" as const, params: { doc } })),
  ];

  const now = new Date();
  return hrefs.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, href),
      lastModified: now,
      changeFrequency: href === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: href === "/" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(l, href)])),
      },
    })),
  );
}

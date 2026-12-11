import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { basePath, site } from "@/config/site";

type Href = Parameters<typeof getPathname>[0]["href"];

export function absoluteUrl(locale: Locale, href: Href): string {
  return `${site.url}${basePath}${getPathname({ locale, href })}`;
}

/** Canonical + hreflang alternates for any route, in every locale. */
export function alternatesFor(locale: Locale, href: Href): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = absoluteUrl(l, href);
  languages["x-default"] = absoluteUrl(routing.defaultLocale, href);
  return { canonical: absoluteUrl(locale, href), languages };
}

type MetaKey = "home" | "fleet" | "howItWorks" | "explore" | "faqs" | "about" | "contact" | "booking";

export async function pageMetadata(locale: Locale, key: MetaKey, href: Href): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t(`${key}.title`);
  const description = t(`${key}.description`);
  return {
    title: { absolute: title },
    description,
    alternates: alternatesFor(locale, href),
    openGraph: {
      title,
      description,
      url: absoluteUrl(locale, href),
      siteName: site.name,
      locale: locale === "es" ? "es_CR" : "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

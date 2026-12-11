import { defineRouting } from "next-intl/routing";

/**
 * Locale-prefixed URLs (/en, /es) with localized slugs for SEO.
 * Internal route names (keys) are English and match the folders in src/app/[locale].
 */
export const routing = defineRouting({
  locales: ["en", "es"],
  defaultLocale: "en",
  localePrefix: "always",
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
  pathnames: {
    "/": "/",
    "/fleet": { en: "/fleet", es: "/flota" },
    "/fleet/[slug]": { en: "/fleet/[slug]", es: "/flota/[slug]" },
    "/how-it-works": { en: "/how-it-works", es: "/como-funciona" },
    "/explore-nosara": { en: "/explore-nosara", es: "/explora-nosara" },
    "/faqs": { en: "/faqs", es: "/preguntas-frecuentes" },
    "/about": { en: "/about", es: "/nosotros" },
    "/contact": { en: "/contact", es: "/contacto" },
    "/booking": { en: "/booking", es: "/reservar" },
    "/legal/[doc]": { en: "/legal/[doc]", es: "/legal/[doc]" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;

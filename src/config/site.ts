/**
 * Business information and deployment paths.
 */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

export const site = {
  name: "ATV2YOU",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://atv2youcostarica-dev.github.io").replace(/\/$/, ""),
  whatsapp: {
    e164: "50688917678",
    display: "+506 8891 7678",
  },
  email: "atv2youcostarica@gmail.com",
  instagram: {
    handle: "atv2youcr",
    url: "https://www.instagram.com/atv2youcr",
  },
  address: {
    locality: "Nosara",
    region: "Guanacaste",
    country: "CR",
  },
  geo: { latitude: 9.9447, longitude: -85.6681 },
  timeZone: "America/Costa_Rica",
  currency: "USD",
} as const;

export function publicAsset(path: string): string {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${site.whatsapp.e164}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

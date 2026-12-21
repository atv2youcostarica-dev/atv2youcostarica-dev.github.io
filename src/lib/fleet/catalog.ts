import type { AtvModel } from "./types";

/**
 * Model catalog for the static public site.
 *
 * Source of truth: ATV2YOU master brief.
 * - Kymco MXU 270: rates confirmed.
 * - Yamaha Kodiak 450 remains inactive until its rate and specifications are confirmed.
 * - No vehicle inventory or live availability is tracked on the site.
 */
const catalog: AtvModel[] = [
  {
    slug: "kymco-mxu-270",
    messageKey: "kymco",
    brand: "Kymco",
    model: "MXU 270",
    mediaId: "kymco",
    galleryIds: ["kymco", "introDetail"],
    rates: {
      currency: "USD",
      dailyRate: 80,
      packages: [
        { days: 7, price: 490 },
        { days: 14, price: 910 },
        { days: 30, price: 1500 },
      ],
      confirmed: true,
    },
    sortOrder: 1,
    active: true,
  },
  {
    slug: "honda-rancher-420",
    messageKey: "hondaRancher",
    brand: "Honda",
    model: "Rancher 420",
    mediaId: "hondaRancher",
    galleryIds: ["hondaRancher"],
    rates: {
      currency: "USD",
      dailyRate: 120,
      packages: [
        { days: 7, price: 700 },
        { days: 14, price: 1330 },
        { days: 30, price: 2400 },
      ],
      confirmed: true,
    },
    sortOrder: 2,
    active: true,
  },
  {
    slug: "yamaha-kodiak-450",
    messageKey: "kodiak",
    brand: "Yamaha",
    model: "Kodiak 450",
    mediaId: "kodiak",
    galleryIds: ["kodiak"],
    rates: {
      currency: "USD",
      dailyRate: 120,
      packages: [],
      confirmed: false,
    },
    sortOrder: 3,
    active: false,
  },
];

export async function getFleet(): Promise<AtvModel[]> {
  return catalog.filter((m) => m.active).sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getModel(slug: string): Promise<AtvModel | undefined> {
  return catalog.find((m) => m.slug === slug && m.active);
}

export function getModelSlugs(): string[] {
  return catalog.filter((m) => m.active).map((m) => m.slug);
}

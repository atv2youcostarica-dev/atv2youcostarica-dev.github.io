/**
 * Photo registry. Every image slot on the site points to an entry here.
 *
 * To add a real photo: drop the file in /public/images and set `src` (e.g. "/images/hero.jpg").
 * While `src` is null, a branded placeholder renders in its place, labelled in development
 * so the team can see which slots still need photography.
 *
 * Alt text lives in messages/{en,es}.json under "media" so it is translated.
 * Phase 4 replaces this file with the admin gallery manager.
 */
export type MediaId =
  | "hero"
  | "intro"
  | "introDetail"
  | "kymco"
  | "kodiak"
  | "hondaRancher"
  | "exploreBeach"
  | "exploreVillage"
  | "exploreRoad"
  | "finalCta";

export type MediaEntry = {
  src: string | null;
  /** Placeholder tint while no photo is set. */
  tone: "charcoal" | "olive" | "sand";
  fit?: "cover" | "contain";
  /** Focal point for object-position, e.g. "50% 60%". */
  focus?: string;
};

export const media: Record<MediaId, MediaEntry> = {
  hero: { src: "/images/hero.jpg", tone: "charcoal", focus: "50% 50%" },
  intro: { src: "/images/intro.jpg", tone: "olive", focus: "50% 50%" },
  introDetail: { src: "/images/intro-detail.jpg", tone: "sand", focus: "50% 50%" },
  kymco: { src: "/images/kymco-mxu-270.jpg", tone: "sand", focus: "50% 50%" },
  kodiak: { src: "/images/yamaha-kodiak-450.jpg", tone: "olive", focus: "50% 50%" },
  hondaRancher: {
    src: "/images/2027-fourtrax-rancher-hero_red-1505x923.webp",
    tone: "sand",
    fit: "contain",
    focus: "50% 50%",
  },
  exploreBeach: { src: "/images/explore-beach.jpg", tone: "sand", focus: "50% 50%" },
  exploreVillage: { src: "/images/explore-village.jpg", tone: "olive", focus: "50% 50%" },
  exploreRoad: { src: "/images/explore-road.jpg", tone: "charcoal", focus: "50% 50%" },
  finalCta: { src: "/images/final-cta.jpg", tone: "charcoal", focus: "50% 50%" },
};

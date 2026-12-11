import type { AppPathname } from "@/i18n/routing";

export type NavKey = "home" | "fleet" | "howItWorks" | "explore" | "faqs" | "contact" | "about";
export type NavItem = { key: NavKey; href: Exclude<AppPathname, "/fleet/[slug]" | "/legal/[doc]"> };

export const navLeft: NavItem[] = [
  { key: "home", href: "/" },
  { key: "fleet", href: "/fleet" },
  { key: "howItWorks", href: "/how-it-works" },
];

export const navRight: NavItem[] = [
  { key: "explore", href: "/explore-nosara" },
  { key: "faqs", href: "/faqs" },
  { key: "contact", href: "/contact" },
];

export const legalDocs = ["privacy", "terms"] as const;
export type LegalDoc = (typeof legalDocs)[number];

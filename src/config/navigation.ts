import type { AppPathname } from "@/i18n/routing";

export type NavKey = "home" | "fleet" | "howItWorks" | "explore" | "faqs" | "contact" | "about";
export type NavItem = {
  key: NavKey;
  href: Exclude<AppPathname, "/fleet/[slug]" | "/legal/[doc]">;
  section?: string;
};

export const navLeft: NavItem[] = [
  { key: "home", href: "/" },
  { key: "fleet", href: "/fleet", section: "fleet" },
  { key: "howItWorks", href: "/how-it-works", section: "how-it-works" },
];

export const navRight: NavItem[] = [];

export const legalDocs = ["privacy", "terms"] as const;
export type LegalDoc = (typeof legalDocs)[number];

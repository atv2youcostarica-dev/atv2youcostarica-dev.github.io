"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { whatsappUrl } from "@/config/site";
import { track } from "@/lib/analytics";

type Props = {
  children: ReactNode;
  /** Pre-filled message. */
  text?: string;
  /** Where on the site the click happened, for analytics. */
  location: string;
  className?: string;
};

export function WhatsAppLink({ children, text, location, className }: Props) {
  const contact = useTranslations("pages.contact");
  return (
    <a
      href={whatsappUrl(text ?? contact("whatsappMessage"))}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track("whatsapp_click", { location })}
    >
      {children}
    </a>
  );
}

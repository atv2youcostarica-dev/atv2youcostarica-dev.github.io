"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

/** Sticky booking bar on small screens. Appears after the first screen, hidden on the booking page. */
export function MobileBookBar() {
  const t = useTranslations("nav");
  const common = useTranslations("common");
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/booking") return null;

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ivory/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-500 ease-[var(--ease-editorial)] lg:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="flex gap-3">
        <WhatsAppLink location="mobile_bar" className={buttonClasses("outline", "md", "flex-1 px-4")}>
          WhatsApp
        </WhatsAppLink>
        <Link
          href="/booking"
          onClick={() => track("book_now_click", { location: "mobile_bar" })}
          className={buttonClasses("primary", "md", "flex-[1.6]")}
        >
          {t("bookNow")}
        </Link>
      </div>
      <span className="sr-only">{common("whatsappUs")}</span>
    </div>
  );
}

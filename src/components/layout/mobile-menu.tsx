"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { navLeft, navRight, type NavItem } from "@/config/navigation";
import { Logo } from "@/components/brand/logo";
import { buttonClasses } from "@/components/ui/button";
import { LanguageSwitcher } from "./language-switcher";
import { cn } from "@/lib/cn";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";

type Props = {
  open: boolean;
  onClose: () => void;
  isActive: (item: NavItem) => boolean;
};

const items: NavItem[] = [...navLeft, ...navRight];

export function MobileMenu({ open, onClose, isActive }: Props) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);

  // Lock scroll, close on Escape, keep focus inside the panel.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={t("mainNavigation")}
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "fixed inset-0 z-[55] flex flex-col bg-charcoal text-ivory transition-[opacity,visibility] duration-500 ease-[var(--ease-editorial)] lg:hidden",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <div className="container-site flex h-20 items-center justify-between">
        <button
          type="button"
          onClick={onClose}
          aria-label={t("closeMenu")}
          className="-ml-2 flex h-11 w-11 items-center justify-center"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>
        <Logo />
        <LanguageSwitcher />
      </div>

      <nav className="container-site flex flex-1 flex-col justify-center" aria-label={t("mainNavigation")}>
        <ul className="space-y-1">
          {items.map((item, i) => (
            <li
              key={item.key}
              className={cn("transition-[opacity,transform] duration-700 ease-[var(--ease-editorial)]", open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")}
              style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
            >
              {item.section ? (
                <a
                  href={pathname === "/" ? `#${item.section}` : `/${locale}/#${item.section}`}
                  onClick={onClose}
                  className="block py-2 font-serif text-[2.4rem] leading-tight text-ivory"
                >
                  {t(item.key)}
                </a>
              ) : (
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActive(item) ? "page" : undefined}
                  className={cn(
                    "block py-2 font-serif text-[2.4rem] leading-tight",
                    isActive(item) ? "text-sand" : "text-ivory",
                  )}
                >
                  {t(item.key)}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-site space-y-4 pb-10">
        <WhatsAppLink
          location="mobile_menu"
          className={buttonClasses("light", "lg", "w-full")}
        >
          {t("bookNow")}
        </WhatsAppLink>
      </div>
    </div>
  );
}

"use client";

import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { navLeft, navRight, type NavItem } from "@/config/navigation";
import { Logo } from "@/components/brand/logo";
import { buttonClasses } from "@/components/ui/button";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";
import { cn } from "@/lib/cn";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";

/** Pages that open with a full-bleed dark image, where the header starts transparent. */
const OVERLAY_PATHS = new Set<string>(["/"]);

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const overlay = OVERLAY_PATHS.has(pathname);
  const transparent = overlay && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  const isActive = (item: NavItem) =>
    item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);

  const navLink = (item: NavItem) => (
    <li key={item.key}>
      {item.section ? (
        <a
          href={pathname === "/" ? `#${item.section}` : `/${locale}/#${item.section}`}
          className="link-line py-1 text-[0.8rem] font-medium tracking-[0.06em]"
        >
          {t(item.key)}
        </a>
      ) : (
        <Link
          href={item.href}
          aria-current={isActive(item) ? "page" : undefined}
          className="link-line py-1 text-[0.8rem] font-medium tracking-[0.06em]"
        >
          {t(item.key)}
        </Link>
      )}
    </li>
  );

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-charcoal focus:px-5 focus:py-3 focus:text-ivory"
      >
        {t("skipToContent")}
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow,height] duration-500 ease-[var(--ease-editorial)]",
          transparent
            ? "bg-transparent text-ivory"
            : "bg-ivory/92 text-charcoal shadow-[0_1px_0_var(--color-line)] backdrop-blur-md supports-[backdrop-filter]:bg-ivory/80",
        )}
      >
        {/* Three equal-weight columns: the 1fr sides keep the logo centered on the viewport. */}
        <div
          className={cn(
            "container-site grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-500",
            scrolled ? "h-16 lg:h-[4.5rem]" : "h-20 lg:h-24",
          )}
        >
          <div className="flex items-center">
            <button
              ref={menuButtonRef}
              type="button"
              className="-ml-2 flex h-11 w-11 items-center justify-center lg:hidden"
              aria-label={t("openMenu")}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span className="flex w-6 flex-col gap-[7px]" aria-hidden="true">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-4 bg-current" />
              </span>
            </button>
            <nav aria-label={t("mainNavigation")} className="hidden lg:block">
              <ul className="flex items-center gap-9">{navLeft.map(navLink)}</ul>
            </nav>
          </div>

          <Link href="/" aria-label="ATV2YOU" className="justify-self-center">
            <Logo className={cn("transition-[font-size] duration-500", scrolled && "text-[1.45rem]")} />
          </Link>

          <div className="flex items-center justify-end gap-7">
            <nav aria-label={t("mainNavigation")} className="hidden lg:block">
              <ul className="flex items-center gap-9">{navRight.map(navLink)}</ul>
            </nav>
            <LanguageSwitcher className="hidden lg:flex" />
            <span className="hidden sm:block">
              <WhatsAppLink location="header" className={buttonClasses(transparent ? "light" : "primary", "sm")}>
                {t("bookNow")}
              </WhatsAppLink>
            </span>
            <WhatsAppLink location="header_mobile" className="text-[0.75rem] font-semibold uppercase tracking-[0.16em] sm:hidden">
              {t("book")}
            </WhatsAppLink>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        isActive={isActive}
      />
    </>
  );
}

"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

type Props = { className?: string; size?: "sm" | "lg" };

/** EN / ES toggle. Keeps the visitor on the equivalent page; the choice persists via the NEXT_LOCALE cookie. */
export function LanguageSwitcher({ className, size = "sm" }: Props) {
  const t = useTranslations("language");
  const nav = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === locale) return;
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => {
      router.replace(
        // @ts-expect-error -- params always match the current pathname.
        { pathname, params },
        { locale: next, scroll: false },
      );
    });
  }

  return (
    <div role="group" aria-label={nav("language")} className={cn("flex items-center", isPending && "opacity-60", className)}>
      {routing.locales.map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 ? <span aria-hidden="true" className="mx-1.5 opacity-40">/</span> : null}
          <button
            type="button"
            lang={code}
            onClick={() => switchTo(code)}
            aria-pressed={code === locale}
            aria-label={t("switchTo", { language: t(code) })}
            className={cn(
              "uppercase tracking-[0.14em] transition-opacity",
              size === "sm" ? "text-[0.72rem] font-semibold" : "text-base font-semibold",
              code === locale ? "opacity-100" : "opacity-55 hover:opacity-100",
            )}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  );
}

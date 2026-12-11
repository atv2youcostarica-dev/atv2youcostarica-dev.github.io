import { useTranslations } from "next-intl";
import { ArrowIcon, ButtonLink } from "@/components/ui/button";

/** A request-focused callout overlapping the bottom edge of the hero. */
export function BookingBand() {
  const t = useTranslations("bookingBand");
  return (
    <section id="booking-request" className="relative z-10 scroll-mt-28">
      <div className="container-site -mt-14 md:-mt-16">
        <div className="flex flex-col gap-5 rounded-[1.25rem] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(28,36,35,0.35)] sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="eyebrow text-olive">{t("eyebrow")}</p>
            <p className="mt-2 font-serif text-[1.7rem] leading-tight text-charcoal">{t("title")}</p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">{t("body")}</p>
          </div>
          <ButtonLink href="/booking" size="lg" className="shrink-0">
            {t("cta")}
            <ArrowIcon />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

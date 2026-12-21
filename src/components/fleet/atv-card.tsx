import { useTranslations } from "next-intl";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";
import { buttonClasses } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { formatUsd } from "@/lib/currency";
import type { AtvModel } from "@/lib/fleet/types";

export function AtvCard({ model, priority }: { model: AtvModel; priority?: boolean }) {
  const t = useTranslations("fleet");
  const m = useTranslations(`models.${model.messageKey}`);
  const allSpecs = m.raw("specs") as string[];
  const specs = model.messageKey === "hondaRancher" ? allSpecs : allSpecs.slice(0, 4);
  const rateRows = [
    {
      label: t("dailyRange", { min: 1, max: model.rates.packages[0]?.days ? model.rates.packages[0].days - 1 : 6 }),
      price: t("perDayRate", { price: formatUsd(model.rates.dailyRate) }),
    },
    ...model.rates.packages.map((rate) => ({
      label: t("packageDays", { days: rate.days }),
      price: formatUsd(rate.price),
    })),
  ];

  return (
    <article className="group flex flex-col">
      <div className="relative block aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-sand-soft">
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-editorial)] group-hover:scale-[1.04]">
          <Media id={model.mediaId} decorative priority={priority} sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-7">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow text-olive">{model.brand}</p>
            <h3 className="mt-2 font-serif text-title font-medium text-charcoal">{m("name")}</h3>
          </div>
          <p className="shrink-0 text-right">
            <span className="block text-[0.7rem] uppercase tracking-[0.18em] text-ink-muted">{t("from")}</span>
            <span className="font-serif text-[1.9rem] leading-none text-charcoal">{formatUsd(model.rates.dailyRate)}</span>
            <span className="text-sm text-ink-muted">{t("perDay")}</span>
          </p>
        </div>

        <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-ink-muted">{m("tagline")}</p>

        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-line pt-5 text-[0.85rem] text-charcoal">
          {specs.map((spec) => (
            <li key={spec} className="flex items-center gap-2.5">
              <span className="h-1 w-1 shrink-0 rounded-full bg-olive" aria-hidden="true" />
              {spec}
            </li>
          ))}
        </ul>

        <div className="mt-7 border-t border-line pt-5">
          <h4 className="eyebrow text-olive">{t("rates")}</h4>
          <dl className="mt-3 space-y-2 text-[0.87rem]">
            {rateRows.map((rate) => (
              <div key={rate.label} className="flex justify-between gap-4">
                <dt className="text-ink-muted">{rate.label}</dt>
                <dd className="font-medium text-charcoal">{rate.price}</dd>
              </div>
            ))}
          </dl>
        </div>

        <WhatsAppLink
          location={`fleet_${model.slug}`}
          text={t("whatsappMessage", { model: m("name") })}
          className={`${buttonClasses("primary", "md")} mt-7 self-start`}
        >
          {t("bookNow")}
        </WhatsAppLink>
      </div>
    </article>
  );
}

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowIcon, ButtonLink } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { formatUsd } from "@/lib/currency";
import type { AtvModel } from "@/lib/fleet/types";

export function AtvCard({ model, priority }: { model: AtvModel; priority?: boolean }) {
  const t = useTranslations("fleet");
  const m = useTranslations(`models.${model.messageKey}`);
  const specs = (m.raw("specs") as string[]).slice(0, 4);
  const detailHref = { pathname: "/fleet/[slug]", params: { slug: model.slug } } as const;
  const showPending = !model.rates.confirmed && process.env.NODE_ENV !== "production";

  return (
    <article className="group flex flex-col">
      <Link href={detailHref} className="relative block aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-sand-soft" tabIndex={-1} aria-hidden="true">
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-editorial)] group-hover:scale-[1.04]">
          <Media id={model.mediaId} decorative priority={priority} sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
        {showPending ? (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-danger">
            {t("rateUnconfirmed")}
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col pt-7">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow text-olive">{model.brand}</p>
            <h3 className="mt-2 font-serif text-title font-medium text-charcoal">
              <Link href={detailHref} className="link-line">
                {m("name")}
              </Link>
            </h3>
          </div>
          <p className="shrink-0 text-right">
            <span className="block text-[0.7rem] uppercase tracking-[0.18em] text-ink-muted">{t("from")}</span>
            <span className="font-serif text-[1.9rem] leading-none text-charcoal">{formatUsd(model.rates.dailyRate)}</span>
            <span className="text-sm text-ink-muted">{t("perDay")}</span>
          </p>
        </div>

        <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-ink-muted">{m("tagline")}</p>

        {specs.length ? (
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-line pt-5 text-[0.85rem] text-charcoal">
            {specs.map((spec) => (
              <li key={spec} className="flex items-center gap-2.5">
                <span className="h-1 w-1 rounded-full bg-olive" aria-hidden="true" />
                {spec}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 border-t border-line pt-5 text-[0.85rem] text-ink-muted">{t("specsPending")}</p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-6 pt-1">
          <ButtonLink href={{ pathname: "/booking", query: { model: model.slug } }} size="md">
            {t("bookNow")}
          </ButtonLink>
          <ButtonLink href={detailHref} variant="ghost" className="text-[0.85rem]">
            <span className="link-line">{t("viewDetails")}</span>
            <ArrowIcon />
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

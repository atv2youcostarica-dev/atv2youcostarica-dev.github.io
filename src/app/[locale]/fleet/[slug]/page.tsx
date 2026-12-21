import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { getModel, getModelSlugs } from "@/lib/fleet/catalog";
import { formatUsd } from "@/lib/currency";
import { alternatesFor } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { ArrowIcon, buttonClasses } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { Reveal } from "@/components/ui/reveal";
import { Included } from "@/components/home/included";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getModelSlugs().map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const model = await getModel(slug);
  if (!model) return {};
  const t = await getTranslations({ locale, namespace: `models.${model.messageKey}` });
  const title = `${t("name")} | ATV2YOU Nosara`;
  return {
    title: { absolute: title },
    description: t("description"),
    alternates: alternatesFor(locale, { pathname: "/fleet/[slug]", params: { slug } }),
    openGraph: { title, description: t("description"), type: "website" },
  };
}

export default async function ModelPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const model = await getModel(slug);
  if (!model) notFound();

  const t = await getTranslations("fleet");
  const m = await getTranslations(`models.${model.messageKey}`);
  const specs = m.raw("specs") as string[];
  const firstPackage = model.rates.packages[0];
  const rateRows = [
    {
      label: firstPackage
        ? t("dailyRange", { min: 1, max: firstPackage.days - 1 })
        : t("packageDays", { days: 1 }),
      price: t("perDayRate", { price: formatUsd(model.rates.dailyRate) }),
    },
    ...model.rates.packages.map((p) => ({ label: t("packageDays", { days: p.days }), price: formatUsd(p.price) })),
  ];

  return (
    <>
      <section className="pb-16 pt-28 md:pt-36">
        <div className="container-site">
          <Link href="/fleet" className="link-line text-[0.8rem] font-medium text-ink-muted">
            {t("backToFleet")}
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
                <Media id={model.mediaId} priority sizes="(min-width: 1024px) 58vw, 100vw" />
              </div>
              {model.galleryIds.length > 1 ? (
                <div className="mt-4 grid grid-cols-3 gap-4" aria-label={t("gallery")}>
                  {model.galleryIds.slice(1).map((id) => (
                    <div key={id} className="relative aspect-square overflow-hidden rounded-[0.9rem]">
                      <Media id={id} sizes="20vw" />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-5">
              <p className="eyebrow text-olive">{model.brand}</p>
              <h1 className="mt-3 font-serif text-headline font-medium text-charcoal">{m("name")}</h1>
              <p className="mt-6 text-[1.05rem] leading-relaxed text-ink-muted">{m("description")}</p>

              <div className="mt-10 rounded-[1.25rem] border border-line bg-white p-6 sm:p-8">
                <h2 className="eyebrow text-olive">{t("rates")}</h2>
                <table className="mt-4 w-full text-[0.95rem]">
                  <caption className="sr-only">{t("rates")}</caption>
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">{t("duration")}</th>
                      <th scope="col">{t("price")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {rateRows.map((row) => (
                      <tr key={row.label}>
                        <th scope="row" className="py-3 text-left font-normal text-ink-muted">{row.label}</th>
                        <td className="py-3 text-right font-semibold text-charcoal">{row.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!model.rates.confirmed && process.env.NODE_ENV !== "production" ? (
                  <p className="mt-3 text-xs text-danger">{t("rateUnconfirmed")}</p>
                ) : null}
                <WhatsAppLink
                  location={`fleet_detail_${model.slug}`}
                  text={t("whatsappMessage", { model: m("name") })}
                  className={`${buttonClasses("primary", "lg")} mt-6 w-full`}
                >
                  {t("bookNow")}
                  <ArrowIcon />
                </WhatsAppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20">
        <div className="container-site">
          <Reveal>
            <h2 className="eyebrow text-olive">{t("keySpecs")}</h2>
          </Reveal>
          {specs.length ? (
            <ul className="mt-8 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
              {specs.map((spec) => (
                <li key={spec} className="border-b border-line py-4 text-charcoal">{spec}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-ink-muted">{t("specsPending")}</p>
          )}
        </div>
      </section>

      <Included />
    </>
  );
}

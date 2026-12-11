import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getFleet } from "@/lib/fleet/catalog";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { AtvCard } from "@/components/fleet/atv-card";
import { Reveal } from "@/components/ui/reveal";
import { Included } from "@/components/home/included";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "fleet", "/fleet");
}

export default async function FleetPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.fleet");
  const models = await getFleet();

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
      <section className="section-y">
        <div className="container-site grid gap-16 md:grid-cols-2 md:gap-10 lg:gap-16">
          {models.map((model, i) => (
            <Reveal key={model.slug} delay={i * 140}>
              <AtvCard model={model} priority={i < 2} />
            </Reveal>
          ))}
        </div>
      </section>
      <Included />
    </>
  );
}

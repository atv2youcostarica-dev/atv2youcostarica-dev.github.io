import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { WhyUs } from "@/components/home/why-us";
import { FinalCta } from "@/components/home/final-cta";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "about", "/about");
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.about");
  const philosophy = t.raw("philosophy") as string[];

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <h2 className="eyebrow text-olive lg:col-span-3">{t("philosophyTitle")}</h2>
          <div className="space-y-10 lg:col-span-8">
            {philosophy.map((line, i) => (
              <Reveal key={line} delay={i * 100}>
                <p className="font-serif text-[1.75rem] leading-snug text-charcoal md:text-[2.1rem]">{line}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <WhyUs />
      <FinalCta />
    </>
  );
}

import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { buttonClasses } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "faqs", "/faqs");
}

/**
 * FAQ content requires confirmed policies (age and license requirements, deposit, cancellation terms,
 * insurance details). Topics are listed; answers are added once confirmed (Phase 2 / admin-managed in Phase 4).
 */
export default async function FaqsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.faqs");
  const common = await getTranslations("common");
  const topics = t.raw("confirmedFacts") as Array<{ question: string; answer: string }>;

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <ul className="divide-y divide-line border-y border-line lg:col-span-7">
            {topics.map((topic) => (
              <li key={topic.question} className="py-6">
                <h2 className="font-serif text-[1.35rem] text-charcoal">{topic.question}</h2>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">{topic.answer}</p>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-4 lg:col-start-9">
            <WhatsAppLink location="faqs" className={buttonClasses("primary", "lg", "w-full")}>
              {common("whatsappUs")}
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { buttonClasses } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "contact", "/contact");
}

/** Contact form ships with the notification service (Phase 4) so submissions are actually delivered. */
export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.contact");
  const common = await getTranslations("common");

  const rows = [
    {
      label: t("whatsapp"),
      value: (
        <WhatsAppLink location="contact" text={t("whatsappMessage")} className="link-line">
          {site.whatsapp.display}
        </WhatsAppLink>
      ),
    },
    {
      label: t("email"),
      value: (
        <a href={`mailto:${site.email}`} className="link-line break-all">
          {site.email}
        </a>
      ),
    },
    {
      label: t("instagram"),
      value: (
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="link-line">
          @{site.instagram.handle}
        </a>
      ),
    },
    { label: t("serviceArea"), value: t("serviceAreaBody") },
  ];

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")}>
        <WhatsAppLink location="contact_hero" text={t("whatsappMessage")} className={buttonClasses("primary", "lg", "mt-10")}>
          {common("whatsappUs")}
        </WhatsAppLink>
      </PageHero>
      <section className="section-y">
        <dl className="container-site">
          {rows.map((row) => (
            <div key={row.label} className="grid gap-2 border-b border-line py-7 first:border-t md:grid-cols-12">
              <dt className="eyebrow pt-2 text-olive md:col-span-3">{row.label}</dt>
              <dd className="font-serif text-[1.6rem] leading-snug text-charcoal md:col-span-9">{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}

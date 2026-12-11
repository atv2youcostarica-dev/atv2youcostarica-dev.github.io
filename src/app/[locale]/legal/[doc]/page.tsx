import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { legalDocs, type LegalDoc } from "@/config/navigation";
import { alternatesFor } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { buttonClasses } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";

type Props = { params: Promise<{ locale: Locale; doc: string }> };

const isLegalDoc = (doc: string): doc is LegalDoc => (legalDocs as readonly string[]).includes(doc);

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => legalDocs.map((doc) => ({ locale, doc })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, doc } = await params;
  if (!isLegalDoc(doc)) return {};
  const t = await getTranslations({ locale, namespace: "legalDocs" });
  const meta = await getTranslations({ locale, namespace: "meta.legal" });
  return {
    title: { absolute: meta("title", { document: t(doc) }) },
    description: meta("description", { document: t(doc) }),
    alternates: alternatesFor(locale, { pathname: "/legal/[doc]", params: { doc } }),
  };
}

/**
 * Legal documents must be drafted and approved by ATV2YOU (rental agreement and insurance terms
 * in particular). Each doc becomes an admin-managed ContentBlock in Phase 4.
 */
export default async function LegalPage({ params }: Props) {
  const { locale, doc } = await params;
  if (!isLegalDoc(doc)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("legalDocs");
  const common = await getTranslations("common");
  const canRenderDraft = doc === "privacy" || doc === "terms";
  const paragraphs = canRenderDraft ? (t.raw(doc === "privacy" ? "privacyDraft" : "termsDraft") as string[]) : [];

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={t(doc)}
        intro={canRenderDraft ? t("draftNotice") : t("pending")}
      >
        <WhatsAppLink location={`legal_${doc}`} className={buttonClasses("outline", "md", "mt-10")}>
          {common("whatsappUs")}
        </WhatsAppLink>
      </PageHero>
      {paragraphs.length ? (
        <section className="pb-24">
          <div className="container-site max-w-3xl space-y-5 text-[1.02rem] leading-relaxed text-ink-muted">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      ) : (
        <div className="h-24" />
      )}
    </>
  );
}

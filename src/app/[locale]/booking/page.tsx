import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getFleet } from "@/lib/fleet/catalog";
import { pageMetadata } from "@/lib/seo";
import { BookingRequestForm } from "@/components/booking/booking-request-form";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "booking", "/booking");
}

export default async function BookingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("booking");
  const modelsT = await getTranslations("models");
  const models = (await getFleet()).map((model) => ({
    slug: model.slug,
    name: modelsT(`${model.messageKey}.name`),
  }));

  return (
    <div className="pb-24 pt-32 md:pt-40">
      <div className="container-site">
        <p className="eyebrow text-olive">{t("eyebrow")}</p>
        <h1 className="mt-4 font-serif text-headline font-medium text-charcoal">{t("title")}</h1>
        <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-ink-muted">{t("intro")}</p>
        <BookingRequestForm models={models} />
      </div>
    </div>
  );
}

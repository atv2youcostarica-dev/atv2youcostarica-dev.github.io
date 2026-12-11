import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getFleet } from "@/lib/fleet/catalog";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/hero";
import { BookingBand } from "@/components/home/booking-band";
import { Intro } from "@/components/home/intro";
import { FleetSection } from "@/components/home/fleet-section";
import { HowItWorks } from "@/components/home/how-it-works";
import { Included } from "@/components/home/included";
import { ExploreNosara } from "@/components/home/explore-nosara";
import { WhyUs } from "@/components/home/why-us";
import { Reviews, type Review } from "@/components/home/reviews";
import { FinalCta } from "@/components/home/final-cta";
import { LocalBusinessJsonLd } from "@/components/seo/local-business-jsonld";

type Props = { params: Promise<{ locale: Locale }> };

/** Verified reviews only. Empty until real guest reviews are collected; the section hides itself. */
const verifiedReviews: Review[] = [];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "home", "/");
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const models = await getFleet();

  return (
    <>
      <LocalBusinessJsonLd locale={locale} models={models} />
      <Hero />
      <BookingBand />
      <Intro />
      <FleetSection models={models} />
      <HowItWorks />
      <Included />
      <ExploreNosara />
      <WhyUs />
      <Reviews reviews={verifiedReviews} />
      <FinalCta />
    </>
  );
}

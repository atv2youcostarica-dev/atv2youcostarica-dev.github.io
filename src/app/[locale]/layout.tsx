import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileBookBar } from "@/components/layout/mobile-book-bar";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { ConsentAndAnalytics } from "@/components/layout/consent";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: hasLocale(routing.locales, locale) ? locale : "en", namespace: "meta" });
  return {
    title: { default: t("home.title"), template: `%s | ${site.name}` },
    description: t("home.description"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang = ${JSON.stringify(locale)}; document.documentElement.classList.add('js')` }} />
      <NextIntlClientProvider>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBookBar />
        <FloatingWhatsApp />
        <ConsentAndAnalytics />
      </NextIntlClientProvider>
    </>
  );
}

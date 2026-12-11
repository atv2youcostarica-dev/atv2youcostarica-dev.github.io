"use client";

import Script from "next/script";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "atv2you-consent";
type Consent = "granted" | "denied";

function readConsent(): Consent | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

/**
 * Cookie consent + GA4 loader. Google Analytics only loads after explicit acceptance,
 * and only when NEXT_PUBLIC_GA_ID is set.
 */
export function ConsentAndAnalytics() {
  const t = useTranslations("consent");
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const [consent, setConsent] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setConsent(readConsent());
    setReady(true);
  }, []);

  function decide(value: Consent) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* storage unavailable: decision applies to this visit only */
    }
    setConsent(value);
  }

  if (!gaId) return null;

  return (
    <>
      {consent === "granted" ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}

      {ready && consent === null ? (
        <div
          role="region"
          aria-label="Cookies"
          className="fixed inset-x-4 bottom-4 z-[45] mx-auto max-w-xl rounded-2xl border border-line bg-ivory p-5 shadow-[0_20px_60px_-20px_rgba(28,36,35,0.35)] sm:p-6"
        >
          <p className="text-sm leading-relaxed text-ink">
            {t("body")}{" "}
            <Link href={{ pathname: "/legal/[doc]", params: { doc: "privacy" } }} className="underline underline-offset-4">
              {t("privacy")}
            </Link>
          </p>
          <div className="mt-4 flex gap-3">
            <Button size="sm" onClick={() => decide("granted")}>
              {t("accept")}
            </Button>
            <Button size="sm" variant="outline" onClick={() => decide("denied")}>
              {t("decline")}
            </Button>
          </div>
        </div>
      ) : null}
    </>
  );
}

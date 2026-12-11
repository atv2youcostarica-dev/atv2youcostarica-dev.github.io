"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("pages.error");

  useEffect(() => {
    // Hook an error reporting service in here (Phase 5).
    console.error(error);
  }, [error]);

  return (
    <section className="container-site flex min-h-[70svh] flex-col items-start justify-center pt-32">
      <h1 className="font-serif text-headline text-charcoal">{t("title")}</h1>
      <p className="mt-4 text-ink-muted">{t("body")}</p>
      <Button className="mt-8" onClick={reset}>
        {t("retry")}
      </Button>
    </section>
  );
}

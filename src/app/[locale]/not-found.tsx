import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  const t = useTranslations("pages.notFound");
  return (
    <section className="container-site flex min-h-[70svh] flex-col items-start justify-center pt-32">
      <p className="eyebrow text-olive">404</p>
      <h1 className="mt-4 font-serif text-headline text-charcoal">{t("title")}</h1>
      <p className="mt-4 text-ink-muted">{t("body")}</p>
      <ButtonLink href="/" className="mt-8">
        {t("cta")}
      </ButtonLink>
    </section>
  );
}

import { useTranslations } from "next-intl";
import { ArrowIcon, ButtonLink } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { Parallax } from "@/components/ui/parallax";
import { Reveal } from "@/components/ui/reveal";

export function FinalCta() {
  const t = useTranslations("finalCta");

  return (
    <section className="relative overflow-hidden bg-charcoal text-ivory">
      <Parallax className="-top-[15%] h-[130%]" strength={0.12}>
        <Media id="finalCta" sizes="100vw" />
      </Parallax>
      <div className="absolute inset-0 bg-[#101514]/55" aria-hidden="true" />
      <div className="container-site relative flex min-h-[80svh] flex-col items-center justify-center py-28 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[16ch] font-serif text-display font-medium text-balance">{t("title")}</h2>
          <p className="mx-auto mt-7 max-w-lg text-[1.05rem] leading-relaxed text-ivory/80">{t("body")}</p>
          <ButtonLink href="/booking" variant="light" size="lg" className="mt-10">
            {t("cta")}
            <ArrowIcon />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

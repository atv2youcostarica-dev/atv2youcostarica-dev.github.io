import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { Media } from "@/components/ui/media";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";
import { buttonClasses, ArrowIcon } from "@/components/ui/button";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal text-ivory">
      <div className="hero-zoom absolute inset-0">
        <Media
          id="hero"
          className="object-[50%_50%] md:object-[50%_85%]"
          priority
          sizes="100vw"
          decorative
        />
      </div>
      <div className="absolute inset-0 bg-[#101514]/35" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/30 to-transparent" aria-hidden="true" />

      <div className="container-site relative pb-[clamp(7rem,14vh,10rem)] pt-40">
        <p className="eyebrow fade-up text-sand" style={delay(150)}>
          {t("location")}
        </p>
        <h1
          className="fade-up mt-6 max-w-[15ch] font-serif text-display font-medium text-balance"
          style={delay(300)}
        >
          {t("title")}
        </h1>
        <p
          className="fade-up mt-7 max-w-xl text-[1.05rem] leading-relaxed text-ivory/80 md:text-lg"
          style={delay(480)}
        >
          {t("subtitle")}
        </p>
        <div className="fade-up mt-10 flex flex-col gap-3 sm:flex-row" style={delay(640)}>
          <WhatsAppLink
            location="hero"
            text={t("whatsappMessage")}
            className={buttonClasses("light", "lg")}
          >
            {t("primaryCta")}
            <ArrowIcon />
          </WhatsAppLink>
          <a href="#fleet" className={buttonClasses("outlineLight", "lg")}>
            {t("secondaryCta")}
          </a>
        </div>
      </div>

      <a
        href="#fleet"
        className="absolute bottom-8 right-5 hidden flex-col items-center gap-3 text-ivory/70 transition-colors hover:text-ivory md:right-10 md:flex"
      >
        <span className="eyebrow [writing-mode:vertical-rl]">{t("scroll")}</span>
        <span className="relative h-14 w-px overflow-hidden bg-ivory/20" aria-hidden="true">
          <span className="scroll-cue absolute inset-0 bg-ivory" />
        </span>
      </a>
    </section>
  );
}

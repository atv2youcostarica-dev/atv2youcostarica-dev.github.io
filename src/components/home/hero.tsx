import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { ArrowIcon, ButtonLink } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { Parallax } from "@/components/ui/parallax";
import { publicAsset } from "@/config/site";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal text-ivory">
      <Parallax className="-top-[10%] h-[120%]">
        <div className="hero-zoom absolute inset-0">
          {/* Image fallback for loading, unsupported autoplay and reduced motion. */}
          <Media id="hero" priority sizes="100vw" decorative />
          <video
            className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src={publicAsset("/videos/atv2you-hero.mp4")} type="video/mp4" />
          </video>
        </div>
      </Parallax>
      {/* Legibility scrims: top for the header, bottom for the headline. */}
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/45 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#101514]/85 via-[#101514]/25 to-transparent" aria-hidden="true" />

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
          <ButtonLink href="/booking" variant="light" size="lg">
            {t("primaryCta")}
            <ArrowIcon />
          </ButtonLink>
          <ButtonLink href="/fleet" variant="outlineLight" size="lg">
            {t("secondaryCta")}
          </ButtonLink>
        </div>
      </div>

      <a
        href="#booking-request"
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

import { useTranslations } from "next-intl";
import type { MediaId } from "@/config/media";
import { ArrowIcon, ButtonLink } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

type Theme = { title: string; body: string };
const themeMedia: MediaId[] = ["exploreBeach", "exploreVillage", "exploreRoad"];

export function ExploreNosara({ showCta = true }: { showCta?: boolean }) {
  const t = useTranslations("explore");
  const themes = t.raw("themes") as Theme[];

  return (
    <section className="section-y overflow-hidden bg-sand-soft">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
          </div>
          <Reveal delay={120} className="lg:col-span-5">
            <p className="text-[1.05rem] leading-relaxed text-ink-muted">{t("body")}</p>
          </Reveal>
        </div>

        {/* Editorial mosaic: one tall image, two stacked. */}
        <div className="mt-16 grid gap-4 md:grid-cols-12 md:h-[36rem] md:grid-rows-2 md:gap-5 lg:h-[44rem]">
          {themeMedia.map((id, i) => {
            const theme = themes[i]!;
            const layout =
              i === 0
                ? "md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto"
                : "md:col-span-5 aspect-[16/10] md:aspect-auto";
            return (
              <Reveal key={id} delay={i * 120} className={`group relative overflow-hidden rounded-[1.25rem] ${layout}`}>
                <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-editorial)] group-hover:scale-[1.04]">
                  <Media id={id} sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 42vw, 100vw"} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory md:p-8">
                  <h3 className="font-serif text-[1.75rem] leading-tight md:text-[2rem]">{theme.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ivory/80">{theme.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col gap-8 border-t border-charcoal/10 pt-10 md:flex-row md:items-start md:justify-between">
          <Reveal className="max-w-2xl">
            <h3 className="font-serif text-[1.4rem] text-charcoal">{themes[3]?.title}</h3>
            <p className="mt-1 text-[0.95rem] text-ink-muted">{themes[3]?.body}</p>
            <p className="mt-6 flex gap-3 text-[0.82rem] leading-relaxed text-ink-muted">
              <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-olive" aria-hidden="true">
                <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.3" />
                <path d="M10 6v5M10 13.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              {t("routesNote")}
            </p>
          </Reveal>
          {showCta ? (
            <Reveal className="shrink-0">
              <ButtonLink href="/explore-nosara" variant="outline" size="lg">
                {t("cta")}
                <ArrowIcon />
              </ButtonLink>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}

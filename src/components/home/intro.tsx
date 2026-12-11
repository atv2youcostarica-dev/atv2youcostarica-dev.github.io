import { useTranslations } from "next-intl";
import { Media } from "@/components/ui/media";
import { Reveal } from "@/components/ui/reveal";

export function Intro() {
  const t = useTranslations("intro");
  const points = t.raw("points") as string[];

  return (
    <section className="section-y">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="relative lg:col-span-6">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] sm:aspect-[5/6]">
            <Media id="intro" sizes="(min-width: 1024px) 45vw, 100vw" />
          </Reveal>
          <Reveal
            delay={200}
            className="absolute -bottom-10 -right-2 hidden aspect-square w-[38%] overflow-hidden rounded-[1rem] border-[6px] border-ivory sm:block lg:-right-10"
          >
            <Media id="introDetail" sizes="20vw" />
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:pl-4">
          <Reveal>
            <p className="eyebrow mb-5 text-olive">{t("eyebrow")}</p>
            <h2 className="font-serif text-headline font-medium text-balance text-charcoal">{t("title")}</h2>
          </Reveal>
          <Reveal delay={120} className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-ink-muted">
            <p>{t("body1")}</p>
            <p>{t("body2")}</p>
          </Reveal>
          <Reveal delay={220}>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {points.map((point, i) => (
                <li key={point} className="flex items-baseline gap-5 py-4">
                  <span className="font-serif text-lg italic text-olive">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[0.95rem] font-medium text-charcoal">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

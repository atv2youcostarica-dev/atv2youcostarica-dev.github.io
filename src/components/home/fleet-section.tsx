import { useTranslations } from "next-intl";
import { AtvCard } from "@/components/fleet/atv-card";
import { ArrowIcon, ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { AtvModel } from "@/lib/fleet/types";

export function FleetSection({ models }: { models: AtvModel[] }) {
  const t = useTranslations("fleet");

  return (
    <section id="fleet" className="section-y border-t border-line bg-white/50">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} intro={t("subtitle")} />
          <Reveal className="shrink-0">
            <ButtonLink href="/fleet" variant="ghost" className="text-[0.85rem]">
              <span className="link-line">{t("viewAll")}</span>
              <ArrowIcon />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-10 lg:gap-16">
          {models.map((model, i) => (
            <Reveal key={model.slug} delay={i * 140}>
              <AtvCard model={model} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useTranslations } from "next-intl";
import { AtvCard } from "@/components/fleet/atv-card";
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
        </div>

        <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-10 lg:gap-16">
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

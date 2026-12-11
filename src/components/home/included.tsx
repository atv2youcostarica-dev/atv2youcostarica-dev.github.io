import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Included() {
  const t = useTranslations("included");
  const items = t.raw("items") as string[];

  return (
    <section className="section-y">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
        </div>

        <ul className="lg:col-span-6 lg:col-start-7">
          {items.map((item, i) => (
            <Reveal
              as="li"
              key={item}
              delay={i * 60}
              className="flex items-center gap-6 border-b border-line py-5 first:border-t"
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-olive" aria-hidden="true">
                <path d="M4 10.5l3.5 3.5L16 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-[1.02rem] text-charcoal">{item}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

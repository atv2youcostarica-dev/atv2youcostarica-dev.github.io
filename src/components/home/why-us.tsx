import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

type Item = { title: string; body: string };

export function WhyUs() {
  const t = useTranslations("why");
  const items = t.raw("items") as Item[];

  return (
    <section className="section-y">
      <div className="container-site">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
        <dl className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 100} className="border-t border-charcoal/80 pt-6">
              <dt className="font-serif text-[1.6rem] leading-tight text-charcoal">{item.title}</dt>
              <dd className="mt-3 text-[0.95rem] leading-relaxed text-ink-muted">{item.body}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

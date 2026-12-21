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
            <Reveal as="li" key={item} delay={i * 60} className="flex items-center gap-5 border-b border-line py-5 first:border-t">
              <IncludedIcon index={i} />
              <span className="text-[0.98rem] text-charcoal">{item}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function IncludedIcon({ index }: { index: number }) {
  const paths = [
    <><path d="M3 12h14M5 12l1.5-4h7L16 12M6 12v3m8-3v3" /><circle cx="6" cy="16" r="1" /><circle cx="14" cy="16" r="1" /></>,
    <><path d="M6 12V9a4 4 0 0 1 8 0v3M4 12h12v4H4z" /><path d="M8 16v1m4-1v1" /></>,
    <><path d="M10 3.5 16 6v4.5c0 3.5-2.5 5.8-6 7-3.5-1.2-6-3.5-6-7V6z" /><path d="m7.5 10.5 1.7 1.7 3.5-3.5" /></>,
    <><circle cx="10" cy="10" r="6.5" /><path d="m7.5 10 1.7 1.7 3.5-3.5M10 3.5v-2M5 5 3.5 3.5" /></>,
    <><path d="M4 15h12M5 15l1-7h8l1 7M7 8l1-3h4l1 3M7 11h6" /><circle cx="7" cy="16.5" r="1" /><circle cx="13" cy="16.5" r="1" /></>,
    <><path d="M4 4h12v9H9l-4 3v-3H4z" /><path d="M7 8h6m-6 2.5h4" /></>,
  ];

  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-olive" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[index]}
    </svg>
  );
}

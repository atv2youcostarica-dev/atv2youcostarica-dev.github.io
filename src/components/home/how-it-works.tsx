import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

type Step = { title: string; body: string };

export function HowItWorks({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const t = useTranslations("how");
  const steps = t.raw("steps") as Step[];

  return (
    <section className="section-y bg-charcoal text-ivory">
      <div className="container-site">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} tone="light" as={headingAs} />

        <ol className="mt-16 grid gap-px overflow-hidden rounded-[1.25rem] bg-ivory/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 110} className="flex flex-col bg-charcoal p-8 lg:p-10">
              <span className="font-serif text-[3.5rem] font-light italic leading-none text-sand/70" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-14 font-serif text-[1.65rem] leading-tight">
                <span className="sr-only">{i + 1}. </span>
                {step.title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ivory/65">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

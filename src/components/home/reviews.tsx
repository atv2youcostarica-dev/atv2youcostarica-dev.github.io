import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export type Review = {
  id: string;
  author: string;
  origin?: string;
  quote: string;
  /** Where the review was originally published (Google, TripAdvisor...). Required: only verified reviews. */
  source: string;
  sourceUrl?: string;
};

/**
 * Verified reviews only. Renders nothing while the list is empty, so the homepage
 * never shows invented testimonials. Phase 4: reviews are managed from the admin.
 */
export function Reviews({ reviews }: { reviews: Review[] }) {
  const t = useTranslations("reviews");
  if (reviews.length === 0) return null;

  return (
    <section className="section-y border-t border-line">
      <div className="container-site">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {reviews.slice(0, 3).map((review, i) => (
            <Reveal as="figure" key={review.id} delay={i * 120} className="flex flex-col">
              <blockquote className="font-serif text-[1.45rem] leading-snug text-charcoal">“{review.quote}”</blockquote>
              <figcaption className="mt-6 text-sm text-ink-muted">
                <span className="font-semibold text-charcoal">{review.author}</span>
                {review.origin ? `, ${review.origin}` : null}
                <span className="mx-2 opacity-40">·</span>
                {review.sourceUrl ? (
                  <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    {review.source}
                  </a>
                ) : (
                  review.source
                )}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

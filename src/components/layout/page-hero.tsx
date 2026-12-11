import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/section-heading";

/** Opening band for inner pages (header is solid there, so this clears it). */
export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="border-b border-line pb-16 pt-36 md:pb-20 md:pt-48">
      <div className="container-site">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
        {children}
      </div>
    </section>
  );
}

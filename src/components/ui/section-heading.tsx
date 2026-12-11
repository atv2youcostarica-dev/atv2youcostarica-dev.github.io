import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({ eyebrow, title, intro, align = "left", tone = "dark", as = "h2", className }: Props) {
  const Heading = as;
  return (
    <Reveal className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      <p className={cn("eyebrow mb-5", tone === "dark" ? "text-olive" : "text-sand")}>{eyebrow}</p>
      <Heading
        className={cn(
          "font-serif font-medium text-balance",
          as === "h1" ? "text-display" : "text-headline",
          tone === "dark" ? "text-charcoal" : "text-ivory",
        )}
      >
        {title}
      </Heading>
      {intro ? (
        <p
          className={cn(
            "mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-pretty",
            align === "center" && "mx-auto",
            tone === "dark" ? "text-ink-muted" : "text-ivory/75",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}

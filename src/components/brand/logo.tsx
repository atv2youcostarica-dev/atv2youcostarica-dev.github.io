import { cn } from "@/lib/cn";

/**
 * Typographic wordmark. Replace with the official ATV2YOU logo (SVG) when available,
 * keeping the same props so the header and footer don't change.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("font-serif text-[1.65rem] font-medium leading-none tracking-[0.08em]", className)}>
      ATV<span className="italic opacity-60">2</span>YOU
    </span>
  );
}

import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "light" | "outline" | "outlineLight" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold tracking-[0.04em] " +
  "transition-[background-color,color,border-color,transform] duration-500 ease-[var(--ease-editorial)] " +
  "disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] whitespace-nowrap";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-charcoal text-ivory hover:bg-olive-deep",
  light: "bg-ivory text-charcoal hover:bg-sand",
  outline: "border border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory",
  outlineLight: "border border-ivory/50 text-ivory hover:border-ivory hover:bg-ivory hover:text-charcoal",
  ghost: "text-charcoal hover:text-olive-deep px-0",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-[0.8rem]",
  md: "h-12 px-7 text-[0.85rem]",
  lg: "h-14 px-9 text-[0.9rem]",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(base, variants[variant], variant === "ghost" ? "h-auto" : sizes[size], className);
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: ButtonVariant; size?: ButtonSize };

/** Internal, locale-aware link styled as a button. */
export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, size, className)} {...props} />;
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant; size?: ButtonSize };

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={cn("h-3.5 w-3.5", className)} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

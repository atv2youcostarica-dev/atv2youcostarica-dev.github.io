import Image from "next/image";
import { useTranslations } from "next-intl";
import { media, type MediaId } from "@/config/media";
import { publicAsset } from "@/config/site";
import { cn } from "@/lib/cn";

type Props = {
  id: MediaId;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Decorative images get empty alt text. */
  decorative?: boolean;
};

const tones = {
  charcoal: "from-[#2b3532] via-[#1c2423] to-[#121816]",
  olive: "from-[#8a8f77] via-[#6b705a] to-[#4c5041]",
  sand: "from-[#e6dccb] via-[#d8c9b2] to-[#bfae94]",
} as const;

/**
 * Fills its (relatively positioned) parent. Renders the registered photo, or a
 * branded placeholder until real photography is added in src/config/media.ts.
 */
export function Media({ id, className, sizes = "100vw", priority, decorative }: Props) {
  const t = useTranslations("media");
  const entry = media[id];
  const alt = decorative ? "" : t(id);

  if (entry.src) {
    return (
      <Image
        src={publicAsset(entry.src)}
        unoptimized
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn(entry.fit === "contain" ? "object-contain" : "object-cover", className)}
        style={entry.focus ? { objectPosition: entry.focus } : undefined}
      />
    );
  }

  const showLabel = process.env.NODE_ENV !== "production";
  return (
    <div
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : alt}
      aria-hidden={decorative || undefined}
      className={cn("absolute inset-0 bg-gradient-to-br", tones[entry.tone], className)}
    >
      <svg className="absolute inset-0 h-full w-full opacity-[0.12] mix-blend-overlay" aria-hidden="true">
        <filter id={`grain-${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${id})`} />
      </svg>
      {showLabel ? (
        <span className="absolute bottom-3 right-3 max-w-[70%] rounded-full bg-black/25 px-3 py-1 text-[0.65rem] tracking-wide text-white/80 backdrop-blur-sm">
          {t("placeholder")} · {id}
        </span>
      ) : null}
    </div>
  );
}

import { LOGO_PATHS, LOGO_VIEWBOX } from "@/lib/brand-glyphs";

/** The Vital Core wordmark. Colour follows `currentColor`, so set it with a text-* class. */
export function Logo({ className, title = "Vital Core" }: { className?: string; title?: string | null }) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      fill="currentColor"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title ?? undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {LOGO_PATHS.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

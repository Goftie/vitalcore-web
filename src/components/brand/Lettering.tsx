import { GLYPH_BOTTOM, GLYPH_TOP, layoutLine } from "@/lib/brand-glyphs";

/**
 * Sets a line of words in the logo's own letterforms (V I T A L C O R E, plus drawn U and Y).
 * Only those letters exist — this is display lettering, not a font.
 * The SVG's width follows its container; height keeps the letter proportions.
 */
export function Lettering({ words, className }: { words: string[]; className?: string }) {
  const { glyphs, width } = layoutLine(words);
  const height = GLYPH_BOTTOM - GLYPH_TOP;
  return (
    <svg
      viewBox={`-1 ${GLYPH_TOP - 1} ${width + 2} ${height + 2}`}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {glyphs.map((g) => (
        <g key={g.key} transform={`translate(${g.dx.toFixed(1)} 0)`}>
          {g.d.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** Relative width of a lettering line, so two lines can share one letter height. */
export function letteringWidth(words: string[]) {
  return layoutLine(words).width;
}

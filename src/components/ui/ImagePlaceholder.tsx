/**
 * Grey wireframe box that stands in for a photo until the client supplies one.
 * Swap it for <Image> later; keep the same wrapper classes so the layout doesn't move.
 */
export function ImagePlaceholder({
  label,
  className = "",
}: {
  /** what the final image should show — printed in the box for reviewers */
  label: string;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`relative overflow-hidden bg-[#DAD6D4] text-[#8A8482] ${className}`}>
      <svg className="absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path d="M0 0L100 100M100 0L0 100" stroke="#C4BFBD" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="flex max-w-full flex-col items-center gap-2 rounded-xl bg-[#DAD6D4]/90 px-3 py-2 text-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <circle cx="9" cy="10" r="1.6" />
            <path d="M3 17l5-5 4 4 3-3 6 6" />
          </svg>
          <span className="text-[11px] font-semibold uppercase tracking-[.1em]">{label}</span>
        </div>
      </div>
    </div>
  );
}

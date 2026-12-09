import { Spark } from "./icons";
import { featureStrip } from "@/data/products";

/** Orange feature strip that scrolls sideways (content is duplicated for a seamless loop). */
export function Marquee({ className = "" }: { className?: string }) {
  const row = (
    <span className="inline-flex items-center gap-7 pr-7">
      {featureStrip.map((t) => (
        <span key={t} className="inline-flex items-center gap-7">
          {t}
          <Spark color="#841000" />
        </span>
      ))}
    </span>
  );
  return (
    <div
      className={`overflow-hidden whitespace-nowrap bg-orange py-[18px] font-head text-[clamp(20px,2vw,28px)] font-medium uppercase text-charcoal ${className}`}
      aria-label={featureStrip.join(", ")}
    >
      <div className="inline-flex animate-marquee" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
}

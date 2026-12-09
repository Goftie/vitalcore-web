import Link from "next/link";
import { ArrowUpRight } from "./icons";
import { SoonLink } from "./SoonLink";

type Variant = "cream" | "orange" | "ghost";
type Size = "md" | "sm";

const pill: Record<Variant, string> = {
  cream:
    "bg-cream text-charcoal border-cream group-hover:bg-orange group-hover:border-orange group-focus-visible:bg-orange group-focus-visible:border-orange",
  orange:
    "bg-orange-700 text-white border-orange-700 group-hover:bg-orange-800 group-hover:border-orange-800 group-focus-visible:bg-orange-800",
  ghost:
    "bg-transparent text-charcoal border-charcoal group-hover:bg-charcoal group-hover:text-cream group-focus-visible:bg-charcoal group-focus-visible:text-cream",
};
const arrow: Record<Variant, string> = {
  cream: "text-cream border-cream group-hover:bg-cream group-hover:text-charcoal",
  orange: "text-orange-700 border-orange-700 group-hover:bg-charcoal group-hover:text-cream group-hover:border-charcoal",
  ghost: "text-charcoal border-charcoal group-hover:bg-charcoal group-hover:text-cream",
};

/** Pill button + round arrow pair (the site's main CTA). `href={null}` = page not designed yet. */
export function Cta({
  href,
  children,
  variant = "ghost",
  size = "md",
  className = "",
}: {
  href: string | null;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}) {
  const h = size === "md" ? "h-[52px] max-[380px]:h-[46px]" : "h-11";
  const inner = (
    <>
      <span
        className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border-[1.5px] font-semibold uppercase tracking-[.06em] transition duration-250 group-hover:-translate-y-0.5 group-hover:shadow-[0_6px_0_rgba(42,36,36,.25)] group-active:translate-y-0 group-active:shadow-none ${h} ${
          size === "md" ? "px-[30px] text-[15px] max-[380px]:px-5 max-[380px]:text-[13px]" : "px-[22px] text-[13px]"
        } ${pill[variant]}`}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={`grid aspect-square place-items-center rounded-full border-[1.5px] transition duration-250 group-hover:rotate-45 ${h} ${arrow[variant]}`}
      >
        <ArrowUpRight size={size === "md" ? 18 : 16} />
      </span>
    </>
  );
  const cls = `group inline-flex items-center gap-1.5 outline-none ${className}`;
  if (href === null) {
    return (
      <SoonLink label={typeof children === "string" ? children : undefined} className={cls}>
        {inner}
      </SoonLink>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

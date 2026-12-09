"use client";

import { useSite } from "@/components/providers";

/** A link to a page that is not designed yet: shows a short note instead of navigating. */
export function SoonLink({
  label,
  className,
  children,
  onClick,
  ...rest
}: { label?: string; className?: string; children: React.ReactNode; onClick?: () => void } & Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "onClick"
>) {
  const { notify } = useSite();
  return (
    <a
      href="#"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
        const name = (label ?? (typeof children === "string" ? children : "")).trim();
        notify(`${name ? `${name} — ` : ""}this page isn’t designed yet.`);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

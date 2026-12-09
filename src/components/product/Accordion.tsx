"use client";

import { useId, useState } from "react";

/** Accordion list. `single` keeps one panel open at a time (FAQ). */
export function Accordion({
  items,
  defaultOpen = [],
  single = false,
  className = "",
}: {
  items: { title: string; content: React.ReactNode }[];
  defaultOpen?: number[];
  single?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState<number[]>(defaultOpen);
  const uid = useId();
  const toggle = (i: number) =>
    setOpen((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : single ? [i] : [...cur, i]));

  return (
    <div className={`border-t-[1.5px] border-charcoal ${className}`}>
      {items.map((it, i) => {
        const isOpen = open.includes(i);
        return (
          <div key={it.title} className="border-b-[1.5px] border-charcoal">
            <button
              type="button"
              id={`${uid}-b${i}`}
              aria-expanded={isOpen}
              aria-controls={`${uid}-p${i}`}
              onClick={() => toggle(i)}
              className="flex w-full items-center justify-between gap-4 py-[18px] text-left text-[17px] font-semibold"
            >
              {it.title}
              <span
                aria-hidden="true"
                className={`relative grid size-8 shrink-0 place-items-center rounded-full transition-colors before:absolute before:left-[10px] before:top-[15px] before:h-0.5 before:w-3 before:rounded before:bg-current after:absolute after:left-[10px] after:top-[15px] after:h-0.5 after:w-3 after:rounded after:bg-current after:transition-transform ${
                  isOpen ? "bg-charcoal text-cream after:rotate-0" : "bg-blush after:rotate-90"
                }`}
              />
            </button>
            <div id={`${uid}-p${i}`} role="region" aria-labelledby={`${uid}-b${i}`} hidden={!isOpen} className="pb-5">
              {it.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}

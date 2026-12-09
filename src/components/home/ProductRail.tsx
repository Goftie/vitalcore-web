"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Cta } from "@/components/ui/Cta";
import { SoonLink } from "@/components/ui/SoonLink";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { catalog } from "@/data/products";

/** "Our Products" — horizontal rail with arrows (4 cards on desktop, swipe on phones). */
export function ProductRail() {
  const rail = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const card = rail.current?.querySelector<HTMLElement>("article");
    if (card) rail.current?.scrollBy({ left: (card.offsetWidth + 24) * dir, behavior: "smooth" });
  };
  const arrowBtn =
    "grid size-12 place-items-center rounded-full border-[1.5px] border-charcoal transition hover:bg-charcoal hover:text-cream";

  return (
    <>
      <div className="mb-5 flex items-center justify-center gap-4 sm:mb-7 sm:justify-between">
        <Cta href="/#products" size="sm">
          Shop All
        </Cta>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous products" className={arrowBtn}>
            <ArrowLeft />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next products" className={arrowBtn}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div
        ref={rail}
        className="grid snap-x snap-mandatory auto-cols-[78%] grid-flow-col gap-6 overflow-x-auto pb-2 [scrollbar-width:none] sm:auto-cols-[calc((100%-24px)/2.4)] lg:auto-cols-[calc((100%-72px)/4)] [&::-webkit-scrollbar]:hidden"
      >
        {catalog.map((p) => {
          const media = (
            <>
              <span className="absolute left-4 top-4 z-[2] rounded-full bg-cream px-3 py-1.5 text-xs font-semibold uppercase tracking-[.08em]">
                {p.tag}
              </span>
              <Image
                src={p.image}
                alt={`${p.name} ${p.isBox ? "box" : "sachet"}`}
                sizes="(min-width:1024px) 25vw, (min-width:640px) 40vw, 78vw"
                className={`absolute inset-0 m-auto drop-shadow-[0_22px_26px_rgba(42,36,36,.25)] transition-transform duration-400 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-2 group-hover:-rotate-3 ${
                  p.isBox ? "h-auto w-[78%]" : "h-[74%] w-auto"
                }`}
              />
            </>
          );
          const mediaCls =
            "relative block aspect-[4/5] w-full overflow-hidden rounded-card bg-blush transition-colors duration-300 group-hover:bg-blush-strong";
          return (
            <Reveal as="article" key={p.id} className="group flex snap-start flex-col items-center gap-[18px] text-center">
              {p.slug ? (
                <Link href={`/products/${p.slug}`} aria-label={`${p.name}, ${p.tag}`} className={mediaCls}>
                  {media}
                </Link>
              ) : (
                <SoonLink label={p.name} aria-label={`${p.name}, ${p.tag}`} className={mediaCls}>
                  {media}
                </SoonLink>
              )}
              <div>
                <h3 className="font-head text-[clamp(22px,1.9vw,28px)] font-medium uppercase leading-none tracking-[-0.005em]">
                  {p.name}
                </h3>
                <p className="mt-1.5 text-[15px] text-muted">{p.subtitle}</p>
              </div>
              <Cta href={p.slug ? `/products/${p.slug}` : null} variant="orange" size="sm">
                Shop Now
              </Cta>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}

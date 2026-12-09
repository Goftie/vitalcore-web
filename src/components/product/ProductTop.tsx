"use client";

import Image from "next/image";
import { useState } from "react";
import { useSite } from "@/components/providers";
import { Accordion } from "./Accordion";
import { BagIcon } from "@/components/ui/icons";
import type { ProductDetail } from "@/data/products";

/** Gallery + buy box (quantity, add to cart) + detail accordions. */
export function ProductTop({ product }: { product: ProductDetail }) {
  const { addToCart } = useSite();
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [status, setStatus] = useState("");
  const img = product.gallery[active];

  return (
    <div className="grid items-start gap-[clamp(32px,4.4vw,72px)] nav:grid-cols-[minmax(0,1fr)_minmax(0,.92fr)]">
      {/* gallery */}
      <div className="grid gap-3">
        <div className={`relative aspect-square overflow-hidden rounded-card ${img.contain ? "bg-blush" : "bg-drive"}`}>
          <Image
            key={active}
            src={img.src}
            alt={img.alt}
            fill
            preload={active === 0}
            sizes="(min-width:861px) 50vw, 100vw"
            className={img.contain ? "object-contain p-[12%]" : "object-cover"}
          />
          <div className="absolute bottom-[18px] left-1/2 flex -translate-x-1/2 gap-1" aria-label="Choose image">
            {product.gallery.map((g, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Image ${i + 1}`}
                aria-current={i === active}
                className="grid size-6 place-items-center"
              >
                <span
                  className={`h-[9px] rounded-full transition-all ${i === active ? "w-[22px] bg-cream" : "w-[9px] bg-cream/60"}`}
                />
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {product.gallery.map((g, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              aria-label={`Show ${g.alt}`}
              className={`relative aspect-square overflow-hidden rounded-2xl border-2 bg-blush transition-colors ${
                i === active ? "border-charcoal" : "border-transparent"
              }`}
            >
              <Image src={g.src} alt="" fill sizes="120px" className={g.contain ? "object-contain p-[10%]" : "object-cover"} />
            </button>
          ))}
        </div>
      </div>

      {/* info */}
      <div className="nav:sticky nav:top-[100px]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="font-head text-[clamp(40px,4.2vw,60px)] font-medium leading-none tracking-[-0.01em]">{product.name}</h1>
          <span className="inline-flex h-[30px] items-center whitespace-nowrap rounded-full bg-core px-3.5 text-[13px] font-semibold text-cream">
            {product.badge}
          </span>
        </div>
        <p className="mt-3.5 font-semibold">{product.meta}</p>
        <p className="mt-4 text-[17px] leading-[1.65]">{product.description}</p>

        <p className="mb-4 mt-8 font-head text-[clamp(32px,2.8vw,40px)] font-medium tracking-[-0.005em]">{product.price}</p>
        <div className="flex flex-wrap gap-3">
          <div role="group" aria-label="Quantity" className="flex h-14 items-center rounded-full border-[1.5px] border-charcoal">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="h-full w-[52px] rounded-full text-[22px] hover:bg-blush"
            >
              −
            </button>
            <output aria-live="polite" className="min-w-7 text-center text-lg font-semibold">
              {qty}
            </output>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(20, q + 1))}
              aria-label="Increase quantity"
              className="h-full w-[52px] rounded-full text-[22px] hover:bg-blush"
            >
              +
            </button>
          </div>
          <button
            type="button"
            disabled={added}
            onClick={(e) => {
              addToCart(qty, {
                from: e.currentTarget,
                item: { name: product.name, meta: product.meta, price: product.price, image: product.packImage.src },
              });
              setAdded(true);
              setStatus(`${qty} × ${product.name} added to your cart.`);
              setTimeout(() => setAdded(false), 1600);
            }}
            className={`relative h-14 flex-[1_1_140px] overflow-hidden rounded-full text-[17px] font-semibold text-white transition-colors duration-300 ${
              added ? "bg-core" : "bg-orange-700 hover:bg-orange-800 active:scale-[.98]"
            }`}
          >
            <span
              className={`flex items-center justify-center gap-2 transition duration-300 ${added ? "-translate-y-full opacity-0" : ""}`}
            >
              <BagIcon size={20} /> Add to Cart
            </span>
            <span
              aria-hidden={!added}
              className={`absolute inset-0 flex items-center justify-center gap-2 transition duration-300 ${
                added ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
              }`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              On its way!
            </span>
          </button>
        </div>
        <p role="status" className="mt-2.5 min-h-[22px] text-sm text-muted">
          {status}
        </p>

        <Accordion
          className="mt-5"
          defaultOpen={[0]}
          items={product.details.map((d) => ({
            title: d.title,
            content: (
              <ul className="grid gap-2">
                {d.items.map((it) => (
                  <li key={it} className="relative pl-[22px] before:absolute before:left-0 before:font-bold before:text-orange-700 before:content-['+']">
                    {it}
                  </li>
                ))}
              </ul>
            ),
          }))}
        />

        <div className="mt-12">
          <h2 className="mb-3.5 font-head text-[clamp(28px,2.6vw,38px)] font-medium leading-[1.05] tracking-[-0.005em]">
            {product.moreTitle}
          </h2>
          <p className="text-[clamp(18px,1.6vw,22px)] font-medium leading-[1.45]">{product.moreText}</p>
        </div>
      </div>
    </div>
  );
}

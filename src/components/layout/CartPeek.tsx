"use client";

import { useEffect, useState } from "react";
import { SoonLink } from "@/components/ui/SoonLink";
import { CloseIcon } from "@/components/ui/icons";

export type AddedItem = {
  id: number;
  name: string;
  /** e.g. "Lime Flavour | 15 Sachets" */
  meta?: string;
  /** display price per unit, e.g. "THB 1,199" */
  price: string;
  /** image URL (pack shot on a transparent background works best) */
  image: string;
  qty: number;
};

const AUTO_CLOSE_MS = 5000;

function lineTotal(price: string, qty: number) {
  const unit = Number(price.replace(/[^\d.]/g, ""));
  if (!unit) return price;
  const currency = price.replace(/[\d.,\s]+/g, "").trim();
  return `${currency} ${(unit * qty).toLocaleString("en-US")}`.trim();
}

/** "Added to your bag" panel that drops in under the header after Add to Cart. */
export function CartPeek({
  item,
  cartCount,
  onClose,
}: {
  item: AddedItem | null;
  cartCount: number;
  onClose: () => void;
}) {
  // keep the last item on screen while the panel animates out
  const [shown, setShown] = useState<AddedItem | null>(null);
  if (item && item.id !== shown?.id) setShown(item);
  const open = Boolean(item);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <aside
      aria-label="Cart update"
      aria-live="polite"
      inert={!open}
      className={`group/peek fixed right-[clamp(12px,3vw,40px)] top-[88px] z-[80] w-[min(380px,calc(100vw-24px))] origin-top-right transition-[transform,opacity,visibility] duration-500 ease-[cubic-bezier(.3,1.4,.5,1)] max-sm:left-3 max-sm:right-3 max-sm:w-auto ${
        open ? "visible translate-y-0 rotate-0 opacity-100" : "invisible -translate-y-4 rotate-[2deg] opacity-0"
      }`}
    >
      {shown && (
        <div
          key={shown.id}
          className="relative overflow-hidden rounded-[24px] border-[1.5px] border-charcoal bg-cream text-charcoal shadow-[8px_8px_0_var(--color-orange)]"
        >
          {/* header */}
          <div className="flex items-center gap-3 px-5 pb-3 pt-4">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-orange text-charcoal animate-[peek-pop_.5s_.15s_cubic-bezier(.3,1.6,.5,1)_both]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} className="[stroke-dasharray:1] animate-[peek-draw_.4s_.35s_ease-out_both]" />
              </svg>
            </span>
            <p className="flex-1 font-head text-[19px] font-medium uppercase leading-none tracking-[.01em]">
              Added to your bag
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid size-9 place-items-center rounded-full transition hover:bg-blush"
            >
              <CloseIcon size={18} />
            </button>
          </div>

          {/* item */}
          <div className="mx-5 flex items-center gap-4 rounded-2xl bg-blush p-3">
            <span
              aria-hidden="true"
              className="relative size-[72px] shrink-0 rounded-xl bg-cream bg-[length:auto_80%] bg-center bg-no-repeat animate-[peek-drop_.6s_.1s_cubic-bezier(.3,1.5,.5,1)_both]"
              style={{ backgroundImage: `url("${shown.image}")` }}
            >
              <span className="absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full bg-charcoal px-1.5 text-xs font-semibold text-cream">
                ×{shown.qty}
              </span>
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-head text-lg font-medium uppercase leading-tight">{shown.name}</p>
              {shown.meta && <p className="mt-0.5 truncate text-[13px] text-muted">{shown.meta}</p>}
              <p className="mt-1.5 text-[15px] font-semibold">{lineTotal(shown.price, shown.qty)}</p>
            </div>
          </div>

          {/* actions */}
          <div className="px-5 pb-5 pt-4">
            <p className="mb-3 text-sm text-muted">
              Your bag now has <strong className="font-semibold text-charcoal">{cartCount} {cartCount === 1 ? "item" : "items"}</strong>
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onClose}
                className="h-11 rounded-full border-[1.5px] border-charcoal text-[13px] font-semibold uppercase tracking-[.06em] transition hover:bg-charcoal hover:text-cream"
              >
                Keep Shopping
              </button>
              <SoonLink
                label="Cart"
                className="grid h-11 place-items-center rounded-full bg-orange-700 text-[13px] font-semibold uppercase tracking-[.06em] text-white transition hover:bg-orange-800"
              >
                View Bag
              </SoonLink>
            </div>
          </div>

          {/* auto-close timer — pauses while hovered or focused */}
          {open && (
            <span
              aria-hidden="true"
              onAnimationEnd={onClose}
              style={{ animationDuration: `${AUTO_CLOSE_MS}ms` }}
              className="absolute inset-x-0 bottom-0 h-1 origin-left bg-orange animate-[peek-drain_linear_forwards] group-hover/peek:[animation-play-state:paused] group-focus-within/peek:[animation-play-state:paused]"
            />
          )}
        </div>
      )}
    </aside>
  );
}

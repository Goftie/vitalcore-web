"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { CartPeek, type AddedItem } from "@/components/layout/CartPeek";

/* ------------------------------------------------------------------
   Site-wide client state: cart count, search sheet, "coming soon" toast.
   Cart is front-end only for now (kept in sessionStorage so it carries
   across pages in one tab) — swap for the real cart API later.
   ------------------------------------------------------------------ */

type AddOptions = {
  item?: Omit<AddedItem, "qty" | "id">;
  /** element the product flies from (e.g. the Add to Cart button) */
  from?: HTMLElement | null;
};

type SiteState = {
  cartCount: number;
  addToCart: (qty: number, opts?: AddOptions) => void;
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  notify: (message: string) => void;
};

const SiteContext = createContext<SiteState | null>(null);
const CART_KEY = "vc-cart-count";

/** The visible element marked data-cart-target (cart pill on tablet/desktop, menu button on phones). */
function visibleCartTarget() {
  const els = document.querySelectorAll<HTMLElement>("[data-cart-target]");
  for (const el of els) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) return el;
  }
  return null;
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Pack image arcs from the button into the cart, then the cart pops with a small burst. */
function flyToCart(from: HTMLElement, target: HTMLElement, imageSrc: string) {
  return new Promise<void>((resolve) => {
    const a = from.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const size = 72;
    const startX = a.left + a.width / 2 - size / 2;
    const startY = a.top + a.height / 2 - size / 2;
    const dx = b.left + b.width / 2 - size / 2 - startX;
    const dy = b.top + b.height / 2 - size / 2 - startY;

    const ghost = document.createElement("div");
    ghost.setAttribute("aria-hidden", "true");
    ghost.style.cssText = `position:fixed;left:${startX}px;top:${startY}px;width:${size}px;height:${size}px;z-index:90;pointer-events:none;border-radius:999px;background:#F4E3DB center/auto 78% no-repeat url("${imageSrc}");box-shadow:0 0 0 3px #FFFAF8,6px 6px 0 #FD562A;`;
    document.body.appendChild(ghost);

    // arc: rise above the straight line, then drop into the cart
    const lift = Math.min(-120, dy * 0.35 - 80);
    const anim = ghost.animate(
      [
        { transform: "translate(0,0) scale(.4) rotate(0deg)", opacity: 0 },
        { transform: "translate(0,-18px) scale(1.08) rotate(-8deg)", opacity: 1, offset: 0.14 },
        { transform: `translate(${dx * 0.5}px,${dy * 0.5 + lift}px) scale(.85) rotate(-160deg)`, offset: 0.55 },
        { transform: `translate(${dx}px,${dy}px) scale(.22) rotate(-330deg)`, opacity: 0.9 },
      ],
      { duration: 820, easing: "cubic-bezier(.45,.05,.4,1)", fill: "forwards" },
    );
    anim.onfinish = () => {
      ghost.remove();
      target.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.22) rotate(-6deg)" }, { transform: "scale(.94)" }, { transform: "scale(1)" }],
        { duration: 520, easing: "cubic-bezier(.3,1.6,.5,1)" },
      );
      burst(b.left + b.width / 2, b.top + b.height / 2);
      resolve();
    };
  });
}

function burst(x: number, y: number) {
  const colors = ["#FD562A", "#E0261B", "#841000", "#FD562A"];
  for (let i = 0; i < 10; i++) {
    const dot = document.createElement("span");
    const angle = (i / 10) * Math.PI * 2 + Math.random() * 0.4;
    const dist = 30 + Math.random() * 18;
    const s = 5 + Math.random() * 4;
    dot.setAttribute("aria-hidden", "true");
    dot.style.cssText = `position:fixed;left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;border-radius:${
      i % 3 === 0 ? "2px" : "999px"
    };background:${colors[i % colors.length]};z-index:90;pointer-events:none;`;
    document.body.appendChild(dot);
    dot
      .animate(
        [
          { transform: "translate(0,0) scale(1)", opacity: 1 },
          { transform: `translate(${Math.cos(angle) * dist}px,${Math.sin(angle) * dist}px) scale(.3) rotate(120deg)`, opacity: 0 },
        ],
        { duration: 560, easing: "cubic-bezier(.2,.8,.2,1)" },
      )
      .finished.then(() => dot.remove());
  }
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [cartCount, setCartCount] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const [added, setAdded] = useState<AddedItem | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = Number(sessionStorage.getItem(CART_KEY)) || 0;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restore from storage after mount
      if (saved) setCartCount(saved);
    } catch {
      /* storage unavailable: start empty */
    }
  }, []);

  const addToCart = useCallback((qty: number, opts?: AddOptions) => {
    const commit = () => {
      setCartCount((n) => {
        const next = n + qty;
        try {
          sessionStorage.setItem(CART_KEY, String(next));
        } catch {
          /* ignore */
        }
        return next;
      });
      if (opts?.item) setAdded({ ...opts.item, qty, id: Date.now() });
    };

    const target = visibleCartTarget();
    if (opts?.from && opts.item && target && !reducedMotion()) {
      setAdded(null);
      flyToCart(opts.from, target, opts.item.image).then(commit);
    } else {
      commit();
    }
  }, []);

  const notify = useCallback((message: string) => {
    setToast({ id: Date.now(), message });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const closePeek = useCallback(() => setAdded(null), []);

  return (
    <SiteContext.Provider value={{ cartCount, addToCart, searchOpen, openSearch, closeSearch, notify }}>
      {children}
      <CartPeek item={added} cartCount={cartCount} onClose={closePeek} />
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-[95] max-w-[calc(100%-32px)] -translate-x-1/2 rounded-full bg-charcoal px-5 py-3 text-center text-sm text-cream transition duration-200 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
        }`}
      >
        {toast?.message}
      </div>
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside <SiteProvider>");
  return ctx;
}

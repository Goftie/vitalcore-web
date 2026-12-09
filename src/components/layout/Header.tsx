"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { useSite } from "@/components/providers";
import { SoonLink } from "@/components/ui/SoonLink";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon, UserIcon } from "@/components/ui/icons";

/**
 * overlay — transparent over a full-bleed hero (Home), turns cream once the hero has scrolled past.
 * solid   — cream from the start (inner pages).
 *
 * Layout: phone (<640) logo left + menu right (search/cart live in the menu, red dot when the cart has items);
 * tablet (640–860) menu left, logo centred (equal 1fr side columns), search + cart right — not repeated in the menu; desktop (≥861) full navigation.
 */
export function Header({ variant = "solid" }: { variant?: "overlay" | "solid" }) {
  const { cartCount, openSearch } = useSite();
  const [solid, setSolid] = useState(variant === "solid");
  const [menuOpen, setMenuOpen] = useState(false);
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (variant === "solid") return;
    const hero = document.getElementById("hero");
    const onScroll = () => setSolid(window.scrollY > (hero?.offsetHeight ?? 600) - 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    openBtn.current?.focus();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  const tone = solid
    ? "bg-cream text-charcoal shadow-[0_1px_0_rgba(42,36,36,.12)]"
    : "bg-transparent text-cream";
  const pillBox =
    "h-11 items-center justify-center gap-2 rounded-full border-[1.5px] border-current text-[13px] font-semibold uppercase tracking-[.08em] transition hover:bg-current/10 [&_svg]:shrink-0";
  const pill = `inline-flex ${pillBox} px-4`;
  const iconPill = `inline-flex ${pillBox} w-11`;

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-[background,box-shadow] duration-300 ${tone} ${
          variant === "overlay" ? "-mb-[76px]" : ""
        }`}
      >
        <div className="mx-auto grid h-[76px] max-w-[1360px] grid-cols-[1fr_auto] items-center gap-4 px-[clamp(16px,3vw,40px)] sm:grid-cols-[1fr_auto_1fr]">
          {/* menu button: right on phones, left on tablets, hidden on desktop */}
          <button
            ref={openBtn}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={cartCount ? `Open menu, ${cartCount} items in cart` : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            data-cart-target
            className={`${iconPill} relative order-2 justify-self-end sm:order-none sm:justify-self-start nav:hidden`}
          >
            <MenuIcon />
            <span
              aria-hidden="true"
              className={`absolute right-[5px] top-[5px] size-[11px] sm:hidden rounded-full bg-notify shadow-[0_0_0_2px_var(--color-cream)] transition-transform duration-300 ease-[cubic-bezier(.3,1.6,.5,1)] ${
                cartCount ? "scale-100" : "scale-0"
              }`}
            />
          </button>

          <nav aria-label="Main" className="hidden gap-8 text-sm font-semibold uppercase tracking-[.08em] nav:flex">
            {[
              ["Shop", "/#products"],
              ["Our Philosophy", "/#philosophy"],
            ].map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="relative py-1.5 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100"
              >
                {label}
              </Link>
            ))}
            <SoonLink className="relative py-1.5 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100">
              Learn
            </SoonLink>
          </nav>

          <Link
            href="/"
            aria-label="Vital Core home"
            className={`order-1 justify-self-start sm:order-none sm:justify-self-center ${
              solid ? "text-orange" : "text-cream"
            }`}
          >
            <Logo title={null} className="h-[22px] w-auto sm:h-[26px]" />
          </Link>

          <div className="hidden items-center justify-end gap-2 sm:flex">
            <button type="button" onClick={openSearch} aria-label="Search" aria-haspopup="dialog" className={iconPill}>
              <SearchIcon />
            </button>
            <SoonLink label="Account" className={`hidden nav:inline-flex ${pillBox} px-4`}>
              Account <UserIcon />
            </SoonLink>
            <SoonLink label="Cart" aria-label={`Cart, ${cartCount} items`} data-cart-target className={pill}>
              Cart <span>{cartCount}</span>
            </SoonLink>
          </div>
        </div>
      </header>

      {/* menu overlay (phones + tablets) */}
      <div
        id="mobile-nav"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`on-dark fixed inset-0 z-[72] bg-core px-[clamp(16px,3vw,40px)] py-6 text-cream transition-[transform,visibility] duration-400 ease-[cubic-bezier(.2,.8,.2,1)] nav:hidden ${
          menuOpen ? "visible translate-y-0" : "invisible -translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Logo title="Vital Core" className="h-6 w-auto" />
          <button ref={closeBtn} type="button" onClick={closeMenu} aria-label="Close menu" className={iconPill}>
            <CloseIcon />
          </button>
        </div>
        <div className="mt-10 flex flex-wrap gap-2.5 sm:hidden">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openSearch();
            }}
            className="inline-flex h-12 items-center gap-2.5 rounded-full border-[1.5px] border-cream px-5 text-[15px] font-semibold uppercase tracking-[.08em] transition hover:bg-cream hover:text-core"
          >
            <SearchIcon size={18} /> Search
          </button>
          <SoonLink
            label="Cart"
            aria-label={`Cart, ${cartCount} items`}
            className="inline-flex h-12 items-center gap-2.5 rounded-full border-[1.5px] border-cream px-5 text-[15px] font-semibold uppercase tracking-[.08em] transition hover:bg-cream hover:text-core"
          >
            <BagIcon /> Cart
            <span
              className={`grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-[13px] ${
                cartCount ? "bg-notify text-white" : "bg-cream text-core"
              }`}
            >
              {cartCount}
            </span>
          </SoonLink>
        </div>
        <ul className="mt-8 grid gap-2 sm:mt-14 font-head text-5xl font-medium uppercase leading-[1.1] tracking-[-0.01em]">
          <li>
            <Link href="/#products" onClick={() => setMenuOpen(false)}>
              Shop
            </Link>
          </li>
          <li>
            <Link href="/#philosophy" onClick={() => setMenuOpen(false)}>
              Our Philosophy
            </Link>
          </li>
          <li>
            <SoonLink>Learn</SoonLink>
          </li>
          <li>
            <SoonLink onClick={() => setMenuOpen(false)}>Account</SoonLink>
          </li>
        </ul>
      </div>
    </>
  );
}

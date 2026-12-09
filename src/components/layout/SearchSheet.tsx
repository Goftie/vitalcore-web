"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSite } from "@/components/providers";
import { SoonLink } from "@/components/ui/SoonLink";
import { CloseIcon, SearchIcon } from "@/components/ui/icons";
import { catalog } from "@/data/products";

const POPULAR = ["Creatine", "DRIVE", "BALANCE", "Lime"];

function Highlight({ text, q }: { text: string; q: string }) {
  const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-sm bg-orange px-0.5 text-charcoal">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

/** Search sheet: drops from the top, filters the catalogue as you type. "/" opens it. */
export function SearchSheet() {
  const { searchOpen, openSearch, closeSearch } = useSite();
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && searchOpen) closeSearch();
      const tag = (document.activeElement?.tagName ?? "").toLowerCase();
      if (e.key === "/" && !searchOpen && tag !== "input" && tag !== "textarea") {
        e.preventDefault();
        openSearch();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [searchOpen, openSearch, closeSearch]);

  useEffect(() => {
    if (searchOpen) {
      lastFocus.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = "hidden";
      const t = setTimeout(() => input.current?.focus(), 60);
      return () => clearTimeout(t);
    }
    document.body.style.overflow = "";
    lastFocus.current?.focus?.();
  }, [searchOpen]);

  const query = q.trim();
  const hits = useMemo(
    () => catalog.filter((p) => !query || `${p.name} ${p.searchTerms}`.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  const row = (p: (typeof catalog)[number]) => {
    const inner = (
      <>
        <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-blush">
          <Image src={p.image} alt="" className="h-[80%] w-auto object-contain" sizes="64px" />
        </span>
        <span>
          <b className="block font-head text-lg font-medium uppercase">
            <Highlight text={`${p.name}${p.isBox ? " Box" : ""}`} q={query} />
          </b>
          <span className="block text-sm text-muted">
            {p.isBox ? `15 sachets · ${p.tag === "15 Sachets" ? (p.line === "DRIVE" ? "Lime" : "Blueberry") : p.tag}` : `${p.tag} · ${p.subtitle}`}
          </span>
        </span>
      </>
    );
    const cls = "flex items-center gap-4 rounded-2xl p-2.5 transition hover:bg-blush focus-visible:bg-blush";
    return p.slug ? (
      <Link href={`/products/${p.slug}`} className={cls} onClick={closeSearch}>
        {inner}
      </Link>
    ) : (
      <SoonLink label={p.name} className={cls}>
        {inner}
      </SoonLink>
    );
  };

  return (
    <div className={`fixed inset-0 z-[90] ${searchOpen ? "visible" : "invisible"}`} aria-hidden={!searchOpen} inert={!searchOpen}>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close search"
        onClick={closeSearch}
        className={`absolute inset-0 w-full cursor-pointer bg-charcoal/45 transition-opacity duration-300 ${
          searchOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search products"
        className={`relative bg-cream pb-[clamp(28px,3vw,44px)] pt-[clamp(20px,3vw,36px)] text-charcoal shadow-[0_20px_40px_rgba(42,36,36,.18)] transition-transform duration-350 ease-[cubic-bezier(.2,.8,.2,1)] ${
          searchOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-[clamp(16px,3vw,40px)]">
          <form role="search" onSubmit={(e) => e.preventDefault()} className="flex items-center gap-4 border-b-2 border-charcoal pb-3">
            <SearchIcon size={28} className="shrink-0 text-orange-700" />
            <label htmlFor="site-search" className="sr-only">
              Search products
            </label>
            <input
              ref={input}
              id="site-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products"
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent py-1.5 font-head text-[clamp(26px,3.4vw,44px)] font-medium tracking-[-0.01em] outline-none placeholder:text-[#a39b98] [&::-webkit-search-cancel-button]:hidden"
            />
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-charcoal transition hover:bg-charcoal hover:text-cream"
            >
              <CloseIcon />
            </button>
          </form>

          <p className="mb-3 mt-6 eyebrow text-muted">
            {query ? `${hits.length} result${hits.length === 1 ? "" : "s"}` : "Popular searches"}
          </p>
          {!query && (
            <div className="flex flex-wrap gap-2">
              {POPULAR.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setQ(term);
                    input.current?.focus();
                  }}
                  className="h-10 rounded-full border-[1.5px] border-charcoal px-4 text-sm font-semibold transition hover:bg-charcoal hover:text-cream"
                >
                  {term}
                </button>
              ))}
            </div>
          )}
          {query && hits.length === 0 ? (
            <p className="mt-2 text-muted">No products match “{query}”. Try “Creatine”.</p>
          ) : (
            <ul aria-live="polite" className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(min(100%,280px),1fr))] gap-3">
              {hits.map((p) => (
                <li key={p.id}>{row(p)}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

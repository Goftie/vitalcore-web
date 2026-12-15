import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Cta } from "@/components/ui/Cta";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { PLACEHOLDER } from "@/data/products";
import { began, cores, formulate, hero, now, whoFor } from "@/data/philosophy";

export const metadata: Metadata = {
  title: "Our Philosophy",
  description: hero.intro,
};

const coreIcons: Record<(typeof cores)[number]["key"], React.ReactNode> = {
  functions: <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />,
  habits: <path d="M17 3l4 4-4 4M21 7H8a4 4 0 00-4 4M7 21l-4-4 4-4M3 17h13a4 4 0 004-4" />,
  vitality: <path d="M3 12h4l2-5 4 10 2-5h6" />,
};

/** Wraps `term` in a highlight when it appears in `text`. */
function withHighlight(text: string, term?: string) {
  if (!term || !text.includes(term)) return text;
  const [before, after] = text.split(term);
  return (
    <>
      {before}
      <span className="rounded-sm bg-orange/25 font-semibold">{term}</span>
      {after}
    </>
  );
}

const shell = "mx-auto max-w-[1360px] px-[clamp(16px,3vw,40px)]";
const sectionPad = "py-16 sm:py-[clamp(72px,9vw,140px)]";

export default function PhilosophyPage() {
  return (
    <>
      <Header variant="solid" />
      <main id="main">
        {/* Hero */}
        <section aria-labelledby="ph-title" className="pb-16 pt-[clamp(40px,6vw,88px)] sm:pb-[clamp(72px,8vw,120px)]">
          <div className={shell}>
            <Reveal className="mx-auto max-w-[1280px] text-center">
              <p className="eyebrow text-orange-700">{hero.eyebrow}</p>
              <h1 id="ph-title" className="h-display mt-5 !text-[clamp(44px,8vw,112px)]">
                {hero.title[0]}
                <br />
                {hero.title[1]}
              </h1>
              <p className="mt-5 font-head text-[clamp(26px,3.6vw,48px)] font-medium uppercase leading-none tracking-[-0.01em] text-orange-700">
                {hero.tagline}
              </p>
              <p className="mx-auto mt-8 max-w-[560px] text-balance text-[clamp(17px,1.4vw,20px)] leading-[1.55]">{hero.intro}</p>
            </Reveal>
            <Reveal className="mt-[clamp(40px,5vw,72px)]">
              <ImagePlaceholder label="Hero image" className="aspect-[4/3] rounded-card sm:aspect-[16/8]" />
            </Reveal>
          </div>
        </section>

        {/* Three cores */}
        <section aria-labelledby="cores-title" className={`on-dark bg-core text-cream ${sectionPad}`}>
          <div className={shell}>
            <h2 id="cores-title" className="sr-only">
              Three ways we approach health
            </h2>
            <ol className="grid gap-6 lg:grid-cols-3">
              {cores.map((c, i) => (
                <Reveal
                  as="li"
                  key={c.key}
                  className="flex flex-col gap-6 rounded-card bg-cream p-6 text-charcoal shadow-offset transition-transform hover:-translate-y-1.5 lg:gap-8 lg:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-14 place-items-center rounded-full bg-orange">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2A2424" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {coreIcons[c.key]}
                      </svg>
                    </span>
                    <span aria-hidden="true" className="font-head text-[44px] font-medium leading-none text-orange-700">
                      0{i + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="mb-3 font-head text-[clamp(28px,2.4vw,36px)] font-medium uppercase leading-[1.02] tracking-[-0.005em]">
                      {c.title}
                    </h3>
                    <p className="text-base leading-[1.6] text-[#4a4242]">{c.text}</p>
                  </div>
                  <ul className="mt-auto flex flex-wrap gap-2">
                    {c.chips.map((chip) => (
                      <li key={chip} className="rounded-full border-[1.5px] border-charcoal px-3.5 py-1 text-[13px] font-semibold uppercase tracking-[.06em]">
                        {chip}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* How it began */}
        <section aria-labelledby="began-title" className={sectionPad}>
          <div className={`${shell} grid items-center gap-[clamp(40px,6vw,96px)] lg:grid-cols-[.85fr_1.15fr]`}>
            <Reveal className="relative mx-auto w-full max-w-[520px] lg:mx-0">
              <ImagePlaceholder
                label="Founders / Bangkok"
                className="aspect-[4/5] rounded-[999px_999px_32px_32px] shadow-offset"
              />
            </Reveal>
            <Reveal>
              <h2 id="began-title" className="h-section">
                {began.title}
              </h2>
              <p className="mt-8 text-[clamp(17px,1.4vw,20px)] leading-[1.6]">{began.intro}</p>
              <p className="mb-3 mt-6 text-[clamp(17px,1.4vw,20px)] font-semibold">{began.problemsLead}</p>
              <ul className="grid gap-2.5">
                {began.problems.map((p) => (
                  <li key={p} className="relative pl-8 text-[clamp(17px,1.4vw,20px)] before:absolute before:left-0 before:top-0 before:font-head before:text-2xl before:leading-[1.3] before:text-orange-700 before:content-['×']">
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[clamp(17px,1.4vw,20px)] leading-[1.6]">{began.outro}</p>
              <dl className="mt-10 grid max-w-[460px] grid-cols-2 gap-4">
                {began.facts.map((f) => (
                  <div key={f.label} className="flex flex-col rounded-2xl bg-blush px-5 py-4">
                    <dt className="order-2 text-sm text-muted">{f.label}</dt>
                    <dd className="font-head text-[44px] font-medium leading-none text-core">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* How we formulate */}
        <section aria-labelledby="formulate-title" className={`bg-blush ${sectionPad}`}>
          <div className={`${shell} grid gap-[clamp(40px,6vw,96px)] lg:grid-cols-[.8fr_1.2fr]`}>
            <Reveal className="lg:sticky lg:top-[110px] lg:self-start">
              <p className="eyebrow text-orange-700">{formulate.eyebrow}</p>
              <h2 id="formulate-title" className="h-section mt-5 !text-[clamp(36px,4.6vw,68px)]">
                {formulate.title}
              </h2>
            </Reveal>
            <ol className="border-b-[1.5px] border-charcoal">
              {formulate.items.map((it, i) => (
                <Reveal
                  as="li"
                  key={it.title}
                  className="grid gap-x-6 gap-y-3 border-t-[1.5px] border-charcoal py-8 sm:grid-cols-[88px_1fr]"
                >
                  <span aria-hidden="true" className="font-head text-[clamp(40px,4vw,56px)] font-medium leading-none text-orange-700">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="mb-3 font-head text-[clamp(26px,2.6vw,38px)] font-medium uppercase leading-none tracking-[-0.005em]">
                      {it.title}
                    </h3>
                    <p className="max-w-[640px] text-[17px] leading-[1.65]">
                      {withHighlight(it.text, "highlight" in it ? it.highlight : undefined)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Who it's for */}
        <section aria-labelledby="who-title" className={sectionPad}>
          <div className={shell}>
            <Reveal className="mx-auto max-w-[1000px] text-center">
              <p className="eyebrow text-orange-700">{whoFor.eyebrow}</p>
              <h2 id="who-title" className="h-section mt-5">
                {whoFor.title}
              </h2>
              <p className="mx-auto mt-7 max-w-[760px] text-[clamp(17px,1.4vw,20px)] leading-[1.55]">{whoFor.lead}</p>
            </Reveal>
            <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {whoFor.people.map((p) => (
                <Reveal as="li" key={p} className="flex flex-col gap-4">
                  <ImagePlaceholder label="Photo" className="aspect-[4/5] rounded-card" />
                  <p className="text-center font-head text-[clamp(18px,1.8vw,24px)] font-medium uppercase leading-[1.1]">{p}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className="mx-auto mt-12 flex max-w-[760px] flex-col items-center gap-5 text-center">
              <p className="text-[clamp(17px,1.4vw,20px)] leading-[1.55]">{whoFor.outro}:</p>
              <ul className="flex flex-wrap justify-center gap-3">
                {whoFor.places.map((p) => (
                  <li key={p} className="rounded-full bg-orange-700 px-6 py-2.5 text-[14px] font-semibold uppercase tracking-[.08em] text-white">
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Where we are now + sign-off */}
        <section aria-labelledby="now-title" className={`on-dark bg-core text-cream ${sectionPad}`}>
          <div className={shell}>
            <Reveal className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
              <div>
                <p className="eyebrow text-[#ffd9cc]">{now.eyebrow}</p>
                <h2 id="now-title" className="h-section mt-5 !text-[clamp(36px,4.6vw,68px)]">
                  {now.title}
                </h2>
                <p className="mt-7 max-w-[520px] text-[clamp(17px,1.4vw,20px)] leading-[1.55]">{now.text}</p>
              </div>
              {/* TODO: client to supply where to buy (stores / sites) */}
              <div className="grid min-h-[140px] place-items-center rounded-card border-2 border-dashed border-cream/50 p-6 text-center text-cream/80">
                {PLACEHOLDER}
              </div>
            </Reveal>

            <Reveal className="mt-[clamp(64px,8vw,120px)] border-t-[1.5px] border-cream/40 pt-[clamp(48px,6vw,88px)] text-center">
              <p className="h-display max-[430px]:!text-[38px]">
                {now.signoff.map((w) => (
                  <span key={w} className="block">
                    {w}
                  </span>
                ))}
              </p>
              <div className="mt-10 flex justify-center">
                <Cta href="/#products" variant="cream">
                  Shop the range
                </Cta>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}

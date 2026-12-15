import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Lettering, letteringWidth } from "@/components/brand/Lettering";
import { SoonLink } from "@/components/ui/SoonLink";
import { socials } from "@/data/site";
import { SignupForm } from "./SignupForm";

const LINE_1 = ["VITAL", "TO"];
const LINE_2 = ["YOUR", "CORE"];

const columns: { title: string; links: { label: string; href: string | null; external?: boolean }[] }[] = [
  { title: "Products", links: [{ label: "Shop All", href: "/#products" }] },
  {
    title: "Learn",
    links: [
      { label: "About Us", href: "/philosophy" },
      { label: "Blog", href: null },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQs", href: null },
      { label: "Shipping", href: null },
      { label: "Account", href: null },
    ],
  },
  {
    title: "Socials",
    links: [
      { label: "Instagram", href: socials.instagram, external: true },
      { label: "Facebook", href: socials.facebook, external: true },
      { label: "Line Official", href: socials.line, external: true },
      { label: "Email", href: socials.email ? `mailto:${socials.email}` : null },
    ],
  },
];

export function Footer() {
  // both lettering lines share one letter height: line 1 is narrower in proportion
  const ratio = letteringWidth(LINE_1) / letteringWidth(LINE_2);
  return (
    <footer className="overflow-hidden bg-orange pb-8 pt-[clamp(72px,9vw,120px)] text-charcoal">
      <div className="mx-auto max-w-[1360px] px-[clamp(16px,3vw,40px)]">
        <div className="flex flex-col items-center" style={{ ["--ratio" as string]: ratio }}>
          <h2 className="sr-only">Vital to your Core</h2>
          <Lettering
            words={LINE_1}
            className="block h-auto w-[calc(94%*var(--ratio))] text-core sm:w-[min(calc(1180px*var(--ratio)),calc(92%*var(--ratio)))]"
          />
          <div className="relative z-[2] my-5 w-[min(560px,100%)] -rotate-[1.5deg] rounded-[20px] bg-cream p-[22px] shadow-[0_10px_0_var(--color-core)] sm:-rotate-2 lg:my-[-28px]">
            <h3 className="mb-1 font-head text-[22px] font-medium leading-[1.1] tracking-[-0.01em]">
              Make Wellness Part of Your Everyday.
            </h3>
            <p className="mb-3.5 text-[15px] text-muted">Stay connected with us.</p>
            <SignupForm />
          </div>
          <Lettering words={LINE_2} className="block h-auto w-[94%] text-core sm:w-[min(1180px,92%)]" />
        </div>

        <div className="mt-[clamp(64px,8vw,104px)] grid grid-cols-2 gap-8 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="col-span-2 lg:col-span-1">
            <Logo className="mb-4 h-[34px] w-auto text-charcoal" />
            <p className="max-w-[280px] text-[15px]">Vital to your Core.</p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-[13px] font-bold uppercase tracking-[.12em]">{col.title}</h3>
              <ul className="grid gap-2.5 text-[15px] font-semibold uppercase tracking-[.04em]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href && l.external ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        {l.label}
                      </a>
                    ) : l.href?.startsWith("mailto:") ? (
                      <a href={l.href} className="hover:underline">
                        {l.label}
                      </a>
                    ) : l.href ? (
                      <Link href={l.href} className="hover:underline">
                        {l.label}
                      </Link>
                    ) : (
                      <SoonLink className="hover:underline">{l.label}</SoonLink>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t-[1.5px] border-charcoal/40 pt-5 text-sm">
          <span>© 2026 Vital Core Brand (Vital Core Co., Ltd.)</span>
          <span>Vital to your Core</span>
        </div>
      </div>
    </footer>
  );
}

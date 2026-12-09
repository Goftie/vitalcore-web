import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Accordion } from "@/components/product/Accordion";
import { ProductTop } from "@/components/product/ProductTop";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { Leaf, tagIcons } from "@/components/ui/icons";
import { PLACEHOLDER, productSlugs, products } from "@/data/products";

export async function generateStaticParams() {
  return productSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = products[slug];
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = products[slug];
  if (!product) notFound();

  return (
    <>
      <Header variant="solid" />
      <main id="main" className="pt-[clamp(24px,3vw,40px)]">
        <section aria-labelledby="pdp-title" className="mx-auto max-w-[1360px] px-[clamp(16px,3vw,40px)]">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted">
            <Link href="/" className="hover:underline">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/#products" className="hover:underline">
              Shop
            </Link>{" "}
            / <span aria-current="page" className="text-charcoal">{product.name}</span>
          </nav>
          <ProductTop product={product} />
        </section>

        <Marquee className="mt-[clamp(72px,9vw,120px)]" />

        {/* What's inside */}
        <section aria-labelledby="inside-title" className="py-16 sm:py-[clamp(72px,9vw,140px)]">
          <div className="mx-auto max-w-[1360px] px-[clamp(16px,3vw,40px)]">
            <Reveal as="h2" id="inside-title" className="mb-7 font-head text-[clamp(32px,3.4vw,48px)] font-medium leading-none tracking-[-0.01em]">
              What’s Inside {product.name.split(" ")[0]}
            </Reveal>
            {/* The glass stays in a clear centre lane on desktop; text only on the sides. Stacked card below 861px. */}
            <Reveal className="relative overflow-hidden rounded-card bg-charcoal text-cream nav:flex nav:min-h-[clamp(560px,50vw,720px)] nav:items-center nav:bg-[linear-gradient(90deg,#A6AD4D,#BEC468)] nav:p-[clamp(28px,4vw,64px)]">
              <div className="relative h-[clamp(300px,52vw,440px)] nav:absolute nav:inset-y-0 nav:left-1/2 nav:h-full nav:w-auto nav:aspect-square nav:-translate-x-1/2 nav:[mask-image:linear-gradient(90deg,transparent_0,#000_14%,#000_86%,transparent_100%)]">
                <Image src={product.insideImage} alt="DRIVE powder pouring from the sachet into a glass of water" fill sizes="(min-width:861px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(42,36,36,.62)_0%,rgba(42,36,36,.3)_24%,rgba(42,36,36,0)_34%,rgba(42,36,36,0)_66%,rgba(42,36,36,.3)_76%,rgba(42,36,36,.62)_100%)] nav:block" />
              <ul className="relative grid w-full gap-7 px-[clamp(20px,4vw,40px)] py-8 sm:grid-cols-3 nav:grid-cols-1 nav:gap-[clamp(40px,5vw,72px)] nav:p-0">
                {product.ingredients.map((g) => (
                  <li
                    key={g.name}
                    className="grid gap-2 nav:grid-cols-[minmax(0,1fr)_clamp(300px,34vw,480px)_minmax(0,1fr)] nav:items-center nav:gap-0"
                  >
                    <div className="nav:pr-[clamp(12px,2vw,32px)] nav:text-right">
                      <span className="block text-[clamp(13px,1.1vw,16px)] font-semibold uppercase tracking-[.06em]">{g.name}</span>
                      <b className="mt-1.5 block font-head text-[clamp(30px,3.2vw,48px)] font-medium leading-none tracking-[-0.005em] text-orange nav:text-cream">
                        {g.amount}
                      </b>
                    </div>
                    <p className="text-[clamp(14px,1.1vw,16px)] leading-[1.55] text-cream/85 nav:col-start-3 nav:max-w-[320px] nav:pl-[clamp(12px,2vw,32px)] nav:text-cream">
                      {g.description}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Performance */}
        <section aria-labelledby="perf-title" className="pb-16 sm:pb-[clamp(72px,9vw,140px)]">
          <div className="mx-auto grid max-w-[1360px] items-center gap-[clamp(40px,5vw,80px)] px-[clamp(16px,3vw,40px)] nav:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <div>
              <Reveal as="h2" id="perf-title" className="mb-[clamp(36px,4vw,56px)] font-head text-[clamp(32px,3.4vw,48px)] font-medium leading-none tracking-[-0.01em]">
                Support Your Everyday Performance
              </Reveal>
              <div className="grid gap-x-[clamp(24px,3vw,48px)] gap-y-[clamp(32px,4vw,56px)] sm:grid-cols-2">
                {product.benefits.map((b) => (
                  <Reveal key={b.title}>
                    <h3 className="mb-2 flex items-center gap-2.5 text-[clamp(17px,1.5vw,21px)] font-bold uppercase tracking-[.02em] text-orange-700">
                      <Leaf className="text-orange" />
                      {b.title}
                    </h3>
                    <p className="ml-[30px] leading-[1.55]">{b.text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal className="flex flex-col items-center justify-center gap-[clamp(24px,3vw,48px)] sm:flex-row">
              <div className="relative grid w-[clamp(220px,20vw,300px)] shrink-0 place-items-center">
                <span className="absolute aspect-square w-full rounded-full bg-orange" />
                <Image
                  src={product.packImage}
                  alt={`${product.name} sachet`}
                  sizes="200px"
                  className="relative h-[clamp(300px,30vw,420px)] w-auto -rotate-[5deg] drop-shadow-[0_26px_30px_rgba(42,36,36,.3)]"
                />
              </div>
              <ul className="relative z-[1] grid shrink-0 grid-cols-2 gap-3.5 sm:grid-cols-1">
                {product.tags.map((t) => (
                  <li key={t} className="flex items-center gap-3 text-[17px] font-medium">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-charcoal bg-cream">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        {tagIcons[t]}
                      </svg>
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Good to know */}
        <section aria-labelledby="faq-title" className="pb-16 sm:pb-[clamp(72px,9vw,140px)]">
          <div className="mx-auto max-w-[1360px] px-[clamp(16px,3vw,40px)]">
            <Reveal as="h2" id="faq-title" className="mb-7 font-head text-[clamp(32px,3.4vw,48px)] font-medium leading-none tracking-[-0.01em]">
              Good to Know
            </Reveal>
            <div className="grid items-start gap-[clamp(40px,5vw,80px)] nav:grid-cols-[minmax(0,1fr)_minmax(0,.9fr)]">
              <Reveal className="relative aspect-[3/2] overflow-hidden rounded-card shadow-offset sm:aspect-video nav:aspect-[3/2]">
                <Image src={product.faqImage} alt="Woman drinking water from a bottle after training" fill sizes="(min-width:861px) 50vw, 100vw" className="object-cover" />
              </Reveal>
              <Accordion
                single
                defaultOpen={[0]}
                items={product.faqs.map((f) => ({
                  title: f.q,
                  content: <p className={`max-w-[560px] leading-[1.65] ${f.a === PLACEHOLDER ? "italic text-muted" : ""}`}>{f.a}</p>,
                }))}
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

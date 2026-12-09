import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { ProductRail } from "@/components/home/ProductRail";
import { Cta } from "@/components/ui/Cta";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";

import heroImg from "@/assets/img/hero.jpg";
import powderImg from "@/assets/img/powder.jpg";
import runImg from "@/assets/img/pdp-run.jpg";
import drinkImg from "@/assets/img/pdp-drink.jpg";
import liveWellImg from "@/assets/img/live-well.jpg";
import everydayImg from "@/assets/img/everyday.jpg";

const pillars = [
  {
    title: "Research-Informed",
    text: "Guided by scientific research and ingredient knowledge.",
    icon: (
      <>
        <path d="M9 3h6M10 3v6l-5 9a2 2 0 001.8 3h10.4a2 2 0 001.8-3l-5-9V3" />
        <path d="M7.5 15h9" />
      </>
    ),
  },
  {
    title: "Purposefully Formulated",
    text: "Every ingredient has a purpose in supporting a specific wellness goal.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="0.8" fill="currentColor" />
      </>
    ),
  },
  {
    title: "Quality Focused",
    text: "A thoughtful approach to product quality and transparency.",
    icon: (
      <>
        <path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z" />
        <path d="M8.5 12l2.5 2.5 4.5-5" />
      </>
    ),
  },
];

const stories = [
  {
    title: "Live Well",
    kicker: "Move. Recharge. Repeat.",
    text: "Find inspiration to embrace movement, build healthy habits and make time for yourself.",
    cta: "Get Inspired",
    img: liveWellImg,
    alt: "A group of runners crossing the street together",
  },
  {
    title: "Everyday Wellness",
    kicker: "Wellness in Every Moment.",
    text: "Build a more balanced routine through small, intentional choices that support the way you live.",
    cta: "Discover More",
    img: everydayImg,
    alt: "Person relaxing at home next to a BALANCE box",
  },
];

export default function HomePage() {
  return (
    <>
      <Header variant="overlay" />
      <main id="main">
        {/* Hero */}
        <section
          id="hero"
          aria-labelledby="hero-title"
          className="on-dark relative grid min-h-[max(640px,100svh)] place-items-center overflow-hidden text-center text-cream"
        >
          <Image
            src={heroImg}
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="scale-[1.04] object-cover object-[center_30%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(42,36,36,.55)_0%,rgba(42,36,36,.35)_45%,rgba(132,16,0,.55)_100%)]" />
          <div className="relative max-w-[1200px] px-[clamp(16px,3vw,40px)] pb-[72px] pt-[120px] sm:pb-24 sm:pt-[140px]">
            <h1 id="hero-title" className="h-display max-[380px]:text-[46px]">
              A Formula
              <br />
              with Purpose.
            </h1>
            <p className="mx-auto mb-9 mt-7 max-w-[520px] text-sm font-semibold uppercase leading-[1.6] tracking-[.1em]">
              Thoughtfully formulated supplements designed to support your body and bring balance to everyday living.
            </p>
            <Cta href="/#products" variant="cream">
              Explore
            </Cta>
          </div>
        </section>

        <Marquee />

        {/* Products */}
        <section id="products" aria-labelledby="products-title" className="scroll-mt-20 py-16 sm:py-[clamp(72px,9vw,140px)]">
          <div className="mx-auto max-w-[1360px] px-[clamp(16px,3vw,40px)]">
            <Reveal className="mb-8 flex flex-col items-center gap-5 text-center sm:mb-[clamp(40px,5vw,72px)]">
              <p className="eyebrow text-orange-700">Shop the range</p>
              <h2 id="products-title" className="h-section">
                Our Products
              </h2>
            </Reveal>
            <ProductRail />
          </div>
        </section>

        {/* Philosophy */}
        <section
          id="philosophy"
          aria-labelledby="philo-title"
          className="on-dark scroll-mt-20 overflow-hidden bg-core py-16 text-cream sm:py-[clamp(72px,9vw,140px)]"
        >
          <div className="mx-auto max-w-[1360px] px-[clamp(16px,3vw,40px)]">
            <div className="grid items-center gap-[clamp(40px,5vw,80px)] lg:grid-cols-[1.1fr_1fr]">
              <Reveal className="relative h-[clamp(380px,40vw,560px)]" aria-hidden="true">
                <div className="absolute left-0 top-[6%] h-[78%] w-[58%] overflow-hidden rounded-[999px_999px_32px_32px] shadow-offset">
                  <Image src={powderImg} alt="" fill sizes="(min-width:1024px) 30vw, 58vw" className="object-cover" />
                </div>
                <div className="absolute right-[2%] top-0 h-[44%] w-[38%] overflow-hidden rounded-full shadow-offset">
                  <Image src={runImg} alt="" fill sizes="(min-width:1024px) 20vw, 38vw" className="object-cover" />
                </div>
                <div className="absolute bottom-0 right-[8%] h-[44%] w-[36%] overflow-hidden rounded-[32px_999px_999px_999px] shadow-offset">
                  <Image src={drinkImg} alt="" fill sizes="(min-width:1024px) 20vw, 36vw" className="object-cover" />
                </div>
              </Reveal>
              <Reveal className="sm:text-center lg:text-left">
                <p className="eyebrow text-[#ffd9cc]">Our Philosophy</p>
                <h2 id="philo-title" className="h-section mt-5">
                  Wellness begins from within.
                </h2>
                <p className="mb-9 mt-7 max-w-[520px] text-[clamp(17px,1.4vw,20px)] sm:mx-auto lg:mx-0 leading-[1.55]">
                  We believe lasting wellness starts with understanding your body. Through scientific research, purposeful
                  ingredients and thoughtful formulations, we create supplements designed to support a more balanced approach to
                  everyday living.
                </p>
                <Cta href="/#philosophy" variant="cream">
                  Discover Our Philosophy
                </Cta>
              </Reveal>
            </div>
            <div className="mt-[clamp(56px,7vw,96px)] grid gap-6 sm:grid-cols-3">
              {pillars.map((p) => (
                <Reveal
                  as="article"
                  key={p.title}
                  className="flex flex-col gap-7 rounded-card bg-cream p-6 text-charcoal shadow-offset transition-transform hover:-translate-y-1.5 lg:min-h-[280px] lg:gap-14 lg:p-8"
                >
                  <span className="grid size-14 place-items-center rounded-full bg-orange">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2A2424" strokeWidth="1.6" aria-hidden="true">
                      {p.icon}
                    </svg>
                  </span>
                  <div>
                    <h3 className="mb-3 font-head text-[22px] font-medium leading-[1.05] tracking-[-0.005em] lg:text-[26px]">
                      {p.title}
                    </h3>
                    <p className="text-base text-[#4a4242]">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Lifestyle */}
        <section aria-label="Lifestyle" className="py-16 sm:py-[clamp(72px,9vw,140px)]">
          <div className="mx-auto grid max-w-[1360px] gap-6 px-[clamp(16px,3vw,40px)] sm:grid-cols-2">
            {stories.map((s) => (
              <Reveal
                as="article"
                key={s.title}
                className="on-dark group relative flex min-h-[480px] flex-col justify-between overflow-hidden rounded-card p-[clamp(28px,3.5vw,48px)] text-cream sm:min-h-[clamp(460px,62vw,600px)] lg:min-h-[clamp(520px,52vw,720px)]"
              >
                <Image
                  src={s.img}
                  alt={s.alt}
                  fill
                  sizes="(min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-800 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(42,36,36,.72)_0%,rgba(42,36,36,.05)_35%,rgba(42,36,36,.45)_62%,rgba(132,16,0,.92)_100%)]" />
                <div className="relative [text-shadow:0_2px_14px_rgba(42,36,36,.5)]">
                  <h2 className="font-head text-[clamp(32px,5vw,44px)] font-medium uppercase leading-none tracking-[-0.005em] lg:text-[clamp(40px,4.4vw,64px)]">
                    {s.title}
                  </h2>
                  <p className="mt-3.5 text-[clamp(18px,1.6vw,22px)] font-medium">{s.kicker}</p>
                </div>
                <div className="relative">
                  <p className="mb-6 max-w-[440px] text-[17px] [text-shadow:0_2px_14px_rgba(42,36,36,.5)]">{s.text}</p>
                  <Cta href={null} variant="cream" size="sm">
                    {s.cta}
                  </Cta>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

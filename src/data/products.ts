import type { StaticImageData } from "next/image";

import driveSachet from "@/assets/img/drive-sachet.png";
import driveBox from "@/assets/img/drive-box.png";
import balanceSachet from "@/assets/img/balance-sachet.png";
import balanceBox from "@/assets/img/balance-box.png";
import pdpMain from "@/assets/img/pdp-main.jpg";
import pdpDrink from "@/assets/img/pdp-drink.jpg";
import pdpRun from "@/assets/img/pdp-run.jpg";
import faqImg from "@/assets/img/faq.jpg";
import insideImg from "@/assets/img/inside.jpg";

/* All copy below comes from the client mockup ("Vital Core Website Mockup [Revised]").
   Placeholders are marked with PLACEHOLDER and wait for client content. */

export const PLACEHOLDER = "[Waiting for client content]";

export type CatalogItem = {
  id: string;
  line: "DRIVE" | "BALANCE";
  name: string;
  subtitle: string;
  tag: string;
  image: StaticImageData;
  isBox: boolean;
  /** Product page slug. null = page not designed yet (link shows a "coming soon" note). */
  slug: string | null;
  searchTerms: string;
};

export const catalog: CatalogItem[] = [
  {
    id: "drive-sachet",
    line: "DRIVE",
    name: "DRIVE Creatine",
    subtitle: "Boost Athletic Performance",
    tag: "Lime",
    image: driveSachet,
    isBox: false,
    slug: "drive",
    searchTerms: "drive creatine lime energy performance sachet",
  },
  {
    id: "drive-box",
    line: "DRIVE",
    name: "DRIVE Creatine",
    subtitle: "Boost Athletic Performance",
    tag: "15 Sachets",
    image: driveBox,
    isBox: true,
    slug: "drive",
    searchTerms: "drive creatine lime box 15 sachets",
  },
  {
    id: "balance-sachet",
    line: "BALANCE",
    name: "BALANCE Creatine",
    subtitle: "Restoration and Inner Calm",
    tag: "Blueberry",
    image: balanceSachet,
    isBox: false,
    slug: null,
    searchTerms: "balance creatine blueberry restoration calm sachet",
  },
  {
    id: "balance-box",
    line: "BALANCE",
    name: "BALANCE Creatine",
    subtitle: "Restoration and Inner Calm",
    tag: "15 Sachets",
    image: balanceBox,
    isBox: true,
    slug: null,
    searchTerms: "balance creatine blueberry box 15 sachets",
  },
];

export type ProductDetail = {
  slug: string;
  name: string;
  badge: string;
  meta: string;
  description: string;
  price: string;
  gallery: { src: StaticImageData; alt: string; contain?: boolean }[];
  details: { title: string; items: string[] }[];
  moreTitle: string;
  moreText: string;
  insideImage: StaticImageData;
  /* NOTE: amounts and descriptions follow the client mockup. The pack label reads
     Vitamin B12 2.4 mcg, and the B12/Taurine descriptions look swapped — confirm with client. */
  ingredients: { name: string; amount: string; description: string }[];
  benefits: { title: string; text: string }[];
  tags: ("Energy" | "Restoration" | "0% Fat" | "0% Sugar")[];
  packImage: StaticImageData;
  faqImage: StaticImageData;
  faqs: { q: string; a: string }[];
};

export const products: Record<string, ProductDetail> = {
  drive: {
    slug: "drive",
    name: "DRIVE Creatine",
    badge: "Your Daily Routine",
    meta: "Lime Flavour | 15 Sachets",
    description:
      "Designed to support your active lifestyle, DRIVE combines Creatine Monohydrate, Taurine, and Vitamin B12 in a convenient daily formula. Thoughtfully formulated to complement your fitness routine, it helps support muscle energy, physical performance, and everyday vitality.",
    price: "THB 1,199",
    gallery: [
      { src: pdpMain, alt: "DRIVE Creatine sachet with fresh limes" },
      { src: pdpDrink, alt: "DRIVE mixed in a glass with a straw" },
      { src: pdpRun, alt: "Runner on the beach" },
      { src: driveBox, alt: "DRIVE Creatine box of 15 sachets", contain: true },
    ],
    details: [
      {
        title: "Product Benefits",
        items: [
          "Supports energy availability during high-intensity activity.",
          "Supports physical performance during exercise.",
          "Vitamin B12 supports normal energy metabolism.",
          "Convenient formula for your active routine.",
        ],
      },
      {
        title: "Key Ingredient",
        items: ["Creatine Monohydrate 2,500 mg", "Vitamin B12 240 mg", "Taurine 500 mg"],
      },
      { title: "How to Use", items: [PLACEHOLDER] },
    ],
    moreTitle: "More Than Just a Daily Supplement",
    moreText:
      "Designed to fit seamlessly into your active lifestyle, DRIVE brings together three purposeful ingredients in one convenient formula.",
    insideImage: insideImg,
    ingredients: [
      {
        name: "Creatine Monohydrate",
        amount: "2,500 mg",
        description:
          "Well-researched ingredient that supports physical performance during repeated high-intensity exercise.",
      },
      {
        name: "Vitamin B12",
        amount: "240 mg",
        description:
          "An amino sulfonic acid naturally present in the body, included as part of DRIVE’s thoughtfully combined formula.",
      },
      {
        name: "Taurine",
        amount: "500 mg",
        description: "An essential vitamin that contributes to normal energy-yielding metabolism.",
      },
    ],
    benefits: [
      { title: "Energy Metabolism", text: "Vitamin B12 contributes to normal energy-yielding metabolism." },
      {
        title: "Physical Performance",
        text: "Creatine supports physical performance during repeated high-intensity exercise.",
      },
      { title: "Daily Activity", text: "A convenient formula to complement your active lifestyle." },
      { title: "Daily Convenience", text: "Individual sachets make your routine simple and convenient." },
    ],
    tags: ["Energy", "Restoration", "0% Fat", "0% Sugar"],
    packImage: driveSachet,
    faqImage: faqImg,
    faqs: [
      {
        q: "What is DRIVE Creatine?",
        a: "DRIVE is a powdered creatine supplement combining Creatine Monohydrate, Taurine and Vitamin B12 in a convenient individual sachet format.",
      },
      {
        q: "What are the key ingredients in DRIVE?",
        a: "Each sachet contains Creatine Monohydrate (2,500 mg), Vitamin B12 (240 mg) and Taurine (500 mg).",
      },
      { q: "How do I take DRIVE?", a: PLACEHOLDER },
      { q: "When is the best time to take DRIVE?", a: PLACEHOLDER },
      { q: "Can I take DRIVE on days when I don’t exercise?", a: PLACEHOLDER },
    ],
  },
};

export const productSlugs = Object.keys(products);

export const featureStrip = [
  "0% Fat",
  "0% Sugar",
  "Individual Sachets",
  "Research-Informed",
  "Purposefully Formulated",
];

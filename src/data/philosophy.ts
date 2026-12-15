/** Our Philosophy page copy — from the client file "Vital Core-data.pdf" (15 Dec 2026). Edit text here, not in the page. */

export const hero = {
  eyebrow: "Our Philosophy",
  title: ["Wellness begins", "from within."],
  tagline: "Vital to your core.",
  intro: "Real health begins at the core, and we approach it in three ways.",
};

export const cores = [
  {
    key: "functions",
    title: "Core functions",
    text: "We support the systems that carry you through your day: energy, focus, movement and mind. Our first formulas address two of them, inner calm and daily performance.",
    chips: ["Energy", "Focus", "Movement", "Mind"],
  },
  {
    key: "habits",
    title: "Core habits",
    text: "Our sachets fit into the routines you already have, whether that is rest, training or an ordinary day. They sit alongside your habits and support them.",
    chips: ["Rest", "Training", "An ordinary day"],
  },
  {
    key: "vitality",
    title: "Core vitality",
    text: "Health is built gradually, through small daily choices: how you move, how you rest, how you nourish yourself. Every formula starts with research, and we aim to support your wellness one day at a time.",
    chips: ["Move", "Rest", "Nourish"],
  },
] as const;

export const began = {
  title: "How it began",
  intro:
    "Vital Core began in Bangkok, a city that moves fast and asks a lot of the people in it. We’re two siblings who built this brand together. One of us has spent more than ten years in the sports and fitness industry, working closely with how the body moves, carries load, manages stress, and recovers. The other is a lifelong sports enthusiast who is always looking for better ways to support his health. Close experiences with family and loved ones taught them both that what lasts is consistency, not quick fixes.",
  problemsLead: "They kept running into the same problems:",
  problems: [
    "Formulas with too much or too little of what matters",
    "Ingredients that weren’t clearly explained",
    "Products designed for the shelf rather than the body",
  ],
  outro:
    "So they set out to build something different: thoughtfully formulated supplements that support the body’s core systems, made for everyday life and tailored to Southeast Asian lifestyles.",
  facts: [
    { value: "2", label: "Siblings, one brand" },
    { value: "10+", label: "Years in sports & fitness" },
  ],
};

export const formulate = {
  eyebrow: "How we formulate",
  title: "Intentional, from the first ingredient.",
  items: [
    {
      title: "Chosen with purpose",
      text: "Before we select an ingredient, we ask what role it plays in the body, how it works alongside the other ingredients, and what the evidence shows. If the purpose isn’t clear, it doesn’t make the list. We also look closely at the form, because the same nutrient can be used differently by the body depending on how it is made.",
    },
    {
      title: "Meaningful amounts",
      text: "Some products include a token amount of a popular ingredient just so its name can appear on the label. This is known as “fairy dusting,” and we don’t do it. Each amount falls within the range used in published human studies and stays within safe daily limits. More isn’t always better. The right amount is.",
      highlight: "fairy dusting",
    },
    {
      title: "Transparent by default",
      text: "All key ingredients are communicated, and every Vital Core product is FDA approved.",
    },
  ],
} as const;

export const whoFor = {
  eyebrow: "Who it’s for",
  title: "Adults, at any stage.",
  lead: "Our formulas suit healthy adults across ages and routines:",
  people: ["The desk worker", "The runner", "The parent", "The person new to training"],
  outro: "Each sachet mixes into a glass of water in seconds, so you can take it",
  places: ["At home", "At the gym", "On the move"],
};

export const now = {
  eyebrow: "Where we are now",
  title: "Launched in Bangkok.",
  text: "We launched in Bangkok in December 2026 and are available to purchase at:",
  signoff: ["Simple.", "Intentional.", "Evidence-based."],
};

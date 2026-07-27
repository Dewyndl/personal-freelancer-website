export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  startingPrice: number;
  deliveryDays: number;
  technologies: string[];
  featured?: boolean;
  faq: { question: string; answer: string }[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  services: string[];
  problem: string;
  solution: string;
  outcome: string;
  stack: string[];
  liveUrl?: string;
};
export type FixedOffer = { slug: string; serviceSlug: string; title: string; price: number; deliveryDays: number; inclusions: string[]; paymentEnv: string; };

export const services: Service[] = [
  {
    slug: "web-app-development",
    title: "Web application development",
    summary: "A fast, maintainable product for a real business workflow.",
    description: "From a focused internal tool to a customer-facing platform, I build the full web application with a clear handover and room to grow.",
    category: "Development",
    startingPrice: 1800,
    deliveryDays: 21,
    technologies: ["Next.js", "TypeScript", "PostgreSQL"],
    featured: true,
    faq: [
      { question: "What is included?", answer: "Discovery, interface implementation, core flows, deployment, and a practical handover." },
      { question: "Can you join an existing project?", answer: "Yes. I start with a concise technical audit and agree the highest-value next slice." }
    ]
  },
  {
    slug: "landing-page",
    title: "High-converting landing page",
    summary: "A focused page that makes a clear offer and earns the next step.",
    description: "A responsive marketing page with persuasive structure, performance fundamentals, analytics hooks, and clean SEO metadata.",
    category: "Marketing sites",
    startingPrice: 650,
    deliveryDays: 7,
    technologies: ["Next.js", "Tailwind CSS", "Vercel"],
    featured: true,
    faq: [
      { question: "Do you provide the copy?", answer: "I shape the page structure and can work with your copy or help turn raw notes into page-ready text." },
      { question: "Will it be editable?", answer: "Yes. We choose the lightest content workflow that suits how often you need to update it." }
    ]
  },
  {
    slug: "product-audit",
    title: "Product & technical audit",
    summary: "Find the shortest path from a stuck product to a useful release.",
    description: "A hands-on review of your product, codebase, performance, and delivery risks—followed by an ordered, actionable plan.",
    category: "Strategy",
    startingPrice: 420,
    deliveryDays: 5,
    technologies: ["UX review", "Architecture", "Performance"],
    featured: true,
    faq: [
      { question: "What do I receive?", answer: "A concise report, prioritised backlog, and a walkthrough call so the recommendations are immediately usable." },
      { question: "Is this useful before development?", answer: "Especially. It is often the cheapest point to resolve unclear scope and technical assumptions." }
    ]
  }
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "catalogue-to-enquiries",
    title: "Turning a service catalogue into qualified enquiries",
    services: ["Strategy", "Development"],
    problem: "Visitors understood the company, but could not quickly identify the relevant service or send a useful brief.",
    solution: "Rebuilt the information architecture around service intent, added proof where decisions happen, and used a short contextual brief form.",
    outcome: "A clearer route from search page to enquiry, with better context captured before the first conversation.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"]
  },
  {
    slug: "lean-launch-platform",
    title: "A lean launch platform for a new B2B product",
    services: ["Development"],
    problem: "A launch team needed a credible site and product waitlist without introducing a CMS or operational overhead.",
    solution: "Designed a compact component system, static product pages, and a validated lead flow with reliable notifications.",
    outcome: "A fast, editable launch surface that could be deployed and iterated without a large engineering team.",
    stack: ["Next.js", "Tailwind CSS", "Vercel"]
  }
];

export const fixedOffers: FixedOffer[] = [
  { slug: "landing-page-sprint", serviceSlug: "landing-page", title: "Landing page sprint", price: 950, deliveryDays: 7, inclusions: ["One conversion-focused page", "Responsive implementation", "Technical SEO and analytics hooks", "Vercel deployment"], paymentEnv: "PAYMENT_URL_LANDING_PAGE_SPRINT" },
  { slug: "product-audit", serviceSlug: "product-audit", title: "Product audit", price: 520, deliveryDays: 5, inclusions: ["Product and technical review", "Prioritised opportunity list", "Written recommendations", "60-minute walkthrough"], paymentEnv: "PAYMENT_URL_PRODUCT_AUDIT" }
];

export const site = {
  name: "Alex Morgan",
  role: "Independent product engineer",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  email: "hello@example.com"
};

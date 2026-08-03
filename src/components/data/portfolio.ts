export type PortfolioCategoryId = "ai-agents" | "automation" | "website" | "saas";

export type PortfolioSlug =
  | "ledgerflow"
  | "triagebot"
  | "opsloop"
  | "northfield-capital"
  | "hireloop-ai"
  | "billwise";

export type PortfolioProject = {
  slug: PortfolioSlug;
  name: string;
  categoryId: PortfolioCategoryId;
  tags: string[];
};

// Project name is a brand/proper noun and stays unlocalized. Tags are
// technology proper nouns. Summary, metric, and category label all live in
// translations.ts keyed by slug / category id.
export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "ledgerflow",
    name: "Ledgerflow",
    categoryId: "saas",
    tags: ["Next.js", "Stripe Billing", "PostgreSQL"],
  },
  {
    slug: "triagebot",
    name: "TriageBot",
    categoryId: "ai-agents",
    tags: ["Claude", "Vector search", "Zendesk API"],
  },
  {
    slug: "opsloop",
    name: "Opsloop",
    categoryId: "automation",
    tags: ["n8n", "Webhooks", "Internal tools"],
  },
  {
    slug: "northfield-capital",
    name: "Northfield Capital",
    categoryId: "website",
    tags: ["Next.js", "SEO", "CMS"],
  },
  {
    slug: "hireloop-ai",
    name: "Hireloop AI",
    categoryId: "ai-agents",
    tags: ["OpenAI", "Calendar API", "ATS integration"],
  },
  {
    slug: "billwise",
    name: "Billwise",
    categoryId: "saas",
    tags: ["Next.js", "Stripe", "Auth.js"],
  },
];

export const portfolioCategoryIds: (PortfolioCategoryId | "all")[] = [
  "all",
  "ai-agents",
  "automation",
  "website",
  "saas",
];

import type { LucideIcon } from "lucide-react";
import {
  Globe2,
  Workflow,
  LayoutGrid,
  Bot,
  GitBranch,
} from "lucide-react";

export type ServiceId =
  | "ai-website-development"
  | "ai-automation"
  | "custom-saas-development"
  | "ai-agents"
  | "business-process-automation";

export type Service = {
  slug: ServiceId;
  icon: LucideIcon;
  stack: string[];
};

// Name, summary, description, and deliverables live in translations.ts
// keyed by slug, so each service reads correctly in every language.
// `stack` entries are product/technology proper nouns and stay unlocalized.
export const services: Service[] = [
  {
    slug: "ai-website-development",
    icon: Globe2,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel Edge"],
  },
  {
    slug: "ai-automation",
    icon: Workflow,
    stack: ["n8n", "Zapier", "OpenAI", "Anthropic", "Webhooks"],
  },
  {
    slug: "custom-saas-development",
    icon: LayoutGrid,
    stack: ["Next.js", "PostgreSQL", "Stripe Billing", "Clerk / Auth.js"],
  },
  {
    slug: "ai-agents",
    icon: Bot,
    stack: ["Claude", "GPT-4", "LangGraph", "Vector databases"],
  },
  {
    slug: "business-process-automation",
    icon: GitBranch,
    stack: ["Internal tools", "APIs", "Databases", "Custom dashboards"],
  },
];

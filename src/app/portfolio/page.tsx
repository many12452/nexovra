import type { Metadata } from "next";
import PortfolioHubContent from "@/components/portfolio/PortfolioHubContent";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore AI agents, automation systems, SaaS products, and websites built by Nexovra for startups and growing businesses.",
};

export default function PortfolioPage() {
  return <PortfolioHubContent />;
}

import type { Metadata } from "next";
import PricingPageContent from "@/components/pricing/PricingPageContent";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple monthly subscription plans for AI automation, AI agents, SaaS development, and website builds. Starter at $99/mo, Professional at $299/mo, and custom Enterprise pricing.",
};

export default function PricingPage() {
  return <PricingPageContent />;
}

import type { Metadata } from "next";
import ServicesHubContent from "@/components/services/ServicesHubContent";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI website development, AI automation, custom SaaS development, AI agents, and business process automation — built by Nexovra.",
};

export default function ServicesPage() {
  return <ServicesHubContent />;
}

import type { Metadata } from "next";
import FaqPageContent from "@/components/faq/FaqPageContent";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about Nexovra's AI automation, AI agents, SaaS development, and website development services.",
};

export default function FaqPage() {
  return <FaqPageContent />;
}

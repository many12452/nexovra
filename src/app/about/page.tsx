import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Nexovra is an applied AI studio helping startups and small businesses build AI agents, automation, SaaS products, and modern websites.",
};

export default function AboutPage() {
  return <AboutContent />;
}

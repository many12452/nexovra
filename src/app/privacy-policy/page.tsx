import type { Metadata } from "next";
import LegalPageContent from "@/components/legal/LegalPageContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Nexovra's privacy policy — how we collect, use, and protect your data.",
};

export default function PrivacyPolicyPage() {
  return <LegalPageContent doc="privacy" />;
}

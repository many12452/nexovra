import type { Metadata } from "next";
import LegalPageContent from "@/components/legal/LegalPageContent";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Nexovra's terms of service governing use of our website and services.",
};

export default function TermsOfServicePage() {
  return <LegalPageContent doc="terms" />;
}

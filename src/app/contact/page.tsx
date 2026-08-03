import type { Metadata } from "next";
import ContactPageContent from "@/components/contact/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Nexovra to discuss AI automation, AI agents, SaaS development, or a modern website build for your business.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}

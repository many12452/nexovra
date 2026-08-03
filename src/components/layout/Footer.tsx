"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const columns = [
    {
      title: t.footer.company,
      links: [
        { href: "/about", label: t.footer.about },
        { href: "/portfolio", label: t.footer.portfolio },
        { href: "/contact", label: t.footer.contact },
      ],
    },
    {
      title: t.footer.services,
      links: [
        { href: "/services/ai-website-development", label: "AI Website Development" },
        { href: "/services/ai-automation", label: "AI Automation" },
        { href: "/services/custom-saas-development", label: "Custom SaaS Development" },
        { href: "/services/ai-agents", label: "AI Agents" },
        { href: "/services/business-process-automation", label: "Business Process Automation" },
      ],
    },
    {
      title: t.footer.resources,
      links: [
        { href: "/pricing", label: t.footer.pricing },
        { href: "/faq", label: t.footer.faq },
      ],
    },
    {
      title: t.footer.legal,
      links: [
        { href: "/privacy-policy", label: t.footer.privacy },
        { href: "/terms-of-service", label: t.footer.terms },
      ],
    },
  ];

  return (
    <footer className="border-t border-line bg-base-surface">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-brand-gradient shadow-glow" />
              Nexovra
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-secondary">
              {t.footer.tagline}
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted">
                {col.title}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-secondary transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 md:flex-row">
          <p className="text-xs text-ink-muted">
            &copy; {new Date().getFullYear()} Nexovra. {t.footer.rights}
          </p>
          <p className="text-xs text-ink-muted">{t.footer.slogan}</p>
        </div>
      </div>
    </footer>
  );
}

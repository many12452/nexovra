"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LegalPageContent({ doc }: { doc: "privacy" | "terms" }) {
  const { t } = useLanguage();
  const content = doc === "privacy" ? t.legal.privacy : t.legal.terms;

  return (
    <section className="container-px mx-auto max-w-6xl pb-24 pt-40">
      <p className="eyebrow">{t.legal.eyebrow}</p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">
        {content.title}
      </h1>
      <p className="mt-3 text-sm text-ink-muted">{content.lastUpdated}</p>

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[240px_1fr]">
        <nav className="hidden lg:block">
          <div className="glass sticky top-28 rounded-2xl p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              {t.legal.sidebarLabel}
            </p>
            <ul className="mt-4 space-y-3">
              {content.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-sm text-ink-secondary transition-colors hover:text-brand-cyan"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="max-w-none space-y-10 text-sm leading-relaxed text-ink-secondary">
          {content.sections.map((s) => (
            <div id={s.id} key={s.id}>
              <h2 className="font-display text-lg font-semibold text-ink">{s.title}</h2>
              {s.paragraphs.map((p, i) => (
                <p className="mt-3" key={i}>
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {s.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

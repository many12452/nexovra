"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import CTASection from "@/components/home/CTASection";
import { portfolioProjects } from "@/components/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

export default function PortfolioDetailContent({ slug }: { slug: string }) {
  const { t } = useLanguage();
  const project = portfolioProjects.find((p) => p.slug === slug);
  if (!project) return null;

  const copy = t.portfolio.items[project.slug];

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-16">
        <AnimatedBackground />
        <div className="container-px relative mx-auto max-w-4xl">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1 text-sm text-ink-secondary hover:text-ink"
          >
            <ArrowLeft size={14} /> {t.common.backToPortfolio}
          </Link>
          <p className="eyebrow mt-6">{t.portfolio.categories[project.categoryId]}</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-6xl">
            {project.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-secondary">{copy.summary}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-ink-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="container-px mx-auto max-w-5xl pb-24">
        <div className="aspect-video w-full rounded-3xl bg-brand-gradient-soft" />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="glass rounded-2xl p-6">
            <p className="eyebrow">{t.portfolio.detail.category}</p>
            <p className="mt-2 font-display text-lg font-semibold text-ink">
              {t.portfolio.categories[project.categoryId]}
            </p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="eyebrow">{t.portfolio.detail.result}</p>
            <p className="mt-2 font-display text-lg font-semibold text-brand-mint">
              {copy.metric}
            </p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="eyebrow">{t.portfolio.detail.stack}</p>
            <p className="mt-2 text-sm text-ink-secondary">{project.tags.join(" \u00b7 ")}</p>
          </div>
        </div>

        <div className="mt-12 space-y-5 text-base leading-relaxed text-ink-secondary">
          {copy.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-12">
          <Link href="/contact" className="btn-primary">
            {t.common.startProjectLikeThis} <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}

"use client";

import AnimatedBackground from "@/components/ui/AnimatedBackground";
import CTASection from "@/components/home/CTASection";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import { useLanguage } from "@/context/LanguageContext";

export default function PortfolioHubContent() {
  const { t } = useLanguage();

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-16">
        <AnimatedBackground />
        <div className="container-px relative mx-auto max-w-4xl text-center">
          <p className="eyebrow justify-center">{t.portfolio.hub.eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl">
            {t.portfolio.hub.titlePrefix} <span className="gradient-text">{t.portfolio.hub.titleGradient}</span>
            {t.portfolio.hub.titleSuffix}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-secondary">
            {t.portfolio.hub.subtitle}
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl pb-24">
        <PortfolioGrid />
      </section>

      <CTASection />
    </>
  );
}

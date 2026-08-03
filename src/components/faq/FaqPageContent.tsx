"use client";

import AnimatedBackground from "@/components/ui/AnimatedBackground";
import CTASection from "@/components/home/CTASection";
import FaqAccordion from "@/components/faq/FaqAccordion";
import { useLanguage } from "@/context/LanguageContext";

export default function FaqPageContent() {
  const { t } = useLanguage();

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-16">
        <AnimatedBackground />
        <div className="container-px relative mx-auto max-w-4xl text-center">
          <p className="eyebrow justify-center">{t.faq.hero.eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl">
            {t.faq.hero.titlePrefix} <span className="gradient-text">{t.faq.hero.titleGradient}</span>
            {t.faq.hero.titleSuffix}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-secondary">
            {t.faq.hero.subtitle}
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-3xl pb-24">
        <FaqAccordion />
      </section>

      <CTASection />
    </>
  );
}

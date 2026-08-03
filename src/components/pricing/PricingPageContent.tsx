"use client";

import AnimatedBackground from "@/components/ui/AnimatedBackground";
import SectionHeading from "@/components/ui/SectionHeading";
import PricingTable from "@/components/pricing/PricingTable";
import CTASection from "@/components/home/CTASection";
import { useLanguage } from "@/context/LanguageContext";

export default function PricingPageContent() {
  const { t } = useLanguage();

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-16">
        <AnimatedBackground />
        <div className="container-px relative mx-auto max-w-4xl text-center">
          <p className="eyebrow justify-center">{t.pricing.hero.eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl">
            {t.pricing.hero.titlePrefix} <span className="gradient-text">{t.pricing.hero.titleGradient}</span>
            {t.pricing.hero.titleSuffix}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-secondary">
            {t.pricing.hero.subtitle}
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl pb-24">
        <PricingTable />
      </section>

      <section className="section container-px mx-auto max-w-4xl">
        <SectionHeading
          eyebrow={t.pricing.billingFaqSection.eyebrow}
          title={t.pricing.billingFaqSection.title}
          align="center"
          className="mx-auto"
        />
        <div className="mt-12 space-y-4">
          {t.pricing.billingFaq.map((faq) => (
            <div key={faq.question} className="glass rounded-2xl p-6">
              <h3 className="font-display text-base font-semibold text-ink">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}

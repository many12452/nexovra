"use client";

import AnimatedBackground from "@/components/ui/AnimatedBackground";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/home/CTASection";
import { useLanguage } from "@/context/LanguageContext";
import { Target, ShieldCheck, Zap, Users } from "lucide-react";

const valueIcons = [Target, Zap, ShieldCheck, Users];

export default function AboutContent() {
  const { t } = useLanguage();

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-24">
        <AnimatedBackground />
        <div className="container-px relative mx-auto max-w-4xl text-center">
          <p className="eyebrow justify-center">{t.about.hero.eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl">
            {t.about.hero.titlePrefix}{" "}
            <span className="gradient-text">{t.about.hero.titleGradient}</span>
            {t.about.hero.titleSuffix}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-secondary">
            {t.about.hero.subtitle}
          </p>
        </div>
      </section>

      <section className="section container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-8 border-y border-line py-10 md:grid-cols-4">
          {t.about.stats.map(([stat, label]) => (
            <div key={label} className="text-center">
              <p className="font-display text-3xl font-semibold text-ink md:text-4xl">{stat}</p>
              <p className="mt-1 text-xs text-ink-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t.about.valuesSection.eyebrow}
          title={t.about.valuesSection.title}
          align="center"
          className="mx-auto"
        />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.about.values.map((v, i) => {
            const Icon = valueIcons[i];
            return (
              <GlassCard key={v.title}>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient-soft">
                  <Icon size={20} className="text-brand-cyan" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{v.text}</p>
              </GlassCard>
            );
          })}
        </div>
      </section>

      <CTASection />
    </>
  );
}

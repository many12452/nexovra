"use client";

import { Mail, MapPin, Clock } from "lucide-react";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import ContactForm from "@/components/contact/ContactForm";
import { useLanguage } from "@/context/LanguageContext";

const infoIcons = [Mail, Clock, MapPin];

export default function ContactPageContent() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden pt-40 pb-24">
      <AnimatedBackground />
      <div className="container-px relative mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="eyebrow">{t.contact.hero.eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl">
            {t.contact.hero.titlePrefix} <span className="gradient-text">{t.contact.hero.titleGradient}</span>
            {t.contact.hero.titleSuffix}
          </h1>
          <p className="mt-6 text-lg text-ink-secondary">{t.contact.hero.subtitle}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {t.contact.info.map((item, i) => {
              const Icon = infoIcons[i];
              return (
                <div key={item.label} className="glass flex items-center gap-4 rounded-2xl p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient-soft">
                    <Icon size={18} className="text-brand-cyan" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-muted">{item.label}</p>
                    <p className="text-sm font-medium text-ink">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

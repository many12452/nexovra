"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import CTASection from "@/components/home/CTASection";
import { services } from "@/components/data/services";
import { useLanguage } from "@/context/LanguageContext";

export default function ServicesHubContent() {
  const { t } = useLanguage();

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-20">
        <AnimatedBackground />
        <div className="container-px relative mx-auto max-w-4xl text-center">
          <p className="eyebrow justify-center">{t.services.hub.eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl">
            {t.services.hub.titlePrefix} <span className="gradient-text">{t.services.hub.titleGradient}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-secondary">
            {t.services.hub.subtitle}
          </p>
        </div>
      </section>

      <section className="section container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            const copy = t.services.items[service.slug];
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group glass glass-hover flex flex-col justify-between rounded-3xl p-8"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient-soft">
                    <Icon size={22} className="text-brand-cyan" />
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-semibold text-ink">
                    {copy.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {copy.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {service.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-ink-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 flex items-center gap-1 text-sm font-medium text-brand-cyan opacity-0 transition-opacity group-hover:opacity-100">
                  {t.common.whatsIncluded} <ArrowUpRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <CTASection />
    </>
  );
}

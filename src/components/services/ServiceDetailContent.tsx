"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import CTASection from "@/components/home/CTASection";
import { services, type ServiceId } from "@/components/data/services";
import { useLanguage } from "@/context/LanguageContext";

export default function ServiceDetailContent({ slug }: { slug: ServiceId }) {
  const { t } = useLanguage();
  const service = services.find((s) => s.slug === slug);
  if (!service) return null;

  const copy = t.services.items[slug];
  const Icon = service.icon;
  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-20">
        <AnimatedBackground />
        <div className="container-px relative mx-auto max-w-4xl">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient-soft">
            <Icon size={26} className="text-brand-cyan" />
          </div>
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight md:text-6xl">
            {copy.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-secondary">{copy.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">
              {t.hero.ctaPrimary} <ArrowRight size={16} />
            </Link>
            <Link href="/pricing" className="btn-secondary">
              {t.common.viewPricing}
            </Link>
          </div>
        </div>
      </section>

      <section className="section container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="glass rounded-3xl p-8">
            <h2 className="font-display text-xl font-semibold text-ink">{t.common.whatsIncluded}</h2>
            <ul className="mt-6 space-y-4">
              {copy.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm text-ink-secondary">
                  <Check size={16} className="mt-0.5 shrink-0 text-brand-mint" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass rounded-3xl p-8">
            <h2 className="font-display text-xl font-semibold text-ink">{t.common.techWeUse}</h2>
            <p className="mt-2 text-sm text-ink-secondary">{t.services.detail.techIntro}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {service.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section container-px mx-auto max-w-7xl">
        <h2 className="font-display text-2xl font-semibold text-ink">{t.common.exploreOtherServices}</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {otherServices.map((s) => {
            const OtherIcon = s.icon;
            const otherCopy = t.services.items[s.slug];
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="glass glass-hover rounded-2xl p-6"
              >
                <OtherIcon size={20} className="text-brand-cyan" />
                <p className="mt-4 font-display text-base font-semibold text-ink">{otherCopy.name}</p>
                <p className="mt-2 text-sm text-ink-secondary">{otherCopy.summary}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <CTASection />
    </>
  );
}

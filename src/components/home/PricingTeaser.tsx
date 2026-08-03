"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { pricingPlans } from "@/components/data/pricing";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export default function PricingTeaser() {
  const { t } = useLanguage();

  return (
    <section className="section container-px mx-auto max-w-7xl">
      <SectionHeading
        eyebrow={t.pricing.hero.eyebrow}
        title={t.home.pricingTeaser.title}
        description={t.home.pricingTeaser.description}
        align="center"
        className="mx-auto"
      />

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {pricingPlans.map((plan, i) => {
          const copy = t.pricing.plans[plan.id];
          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                "relative rounded-3xl p-8",
                plan.featured
                  ? "glass border-brand-indigo/40 shadow-glow"
                  : "glass"
              )}
            >
              {plan.featured && "featuredLabel" in copy && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-3 py-1 text-xs font-semibold text-white">
                  {copy.featuredLabel}
                </span>
              )}
              <h3 className="font-display text-lg font-semibold text-ink">{copy.name}</h3>
              <p className="mt-2 text-sm text-ink-secondary">{copy.description}</p>
              <p className="mt-6 font-display text-4xl font-semibold text-ink">
                {plan.monthlyPrice !== null ? (
                  <>
                    ${plan.monthlyPrice.toLocaleString()}
                    <span className="text-base font-normal text-ink-muted">
                      /{t.pricing.toggle.monthly.toLowerCase()}
                    </span>
                  </>
                ) : (
                  copy.priceSuffix
                )}
              </p>
              <ul className="mt-6 space-y-3">
                {copy.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink-secondary">
                    <Check size={16} className="mt-0.5 shrink-0 text-brand-mint" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-10 flex justify-center">
        <Link href="/pricing" className="btn-secondary">
          {t.common.seeFullPricing} <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

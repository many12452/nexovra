"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { pricingPlans } from "@/components/data/pricing";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export default function PricingTable() {
  const [annual, setAnnual] = useState(false);
  const { t } = useLanguage();

  return (
    <div>
      <div className="flex justify-center">
        <div className="glass flex items-center gap-1 rounded-full p-1">
          <button
            onClick={() => setAnnual(false)}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-medium transition-colors",
              !annual ? "bg-brand-gradient text-white" : "text-ink-secondary"
            )}
          >
            {t.pricing.toggle.monthly}
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={cn(
              "flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors",
              annual ? "bg-brand-gradient text-white" : "text-ink-secondary"
            )}
          >
            {t.pricing.toggle.annual}
            <span className="rounded-full bg-brand-mint/20 px-2 py-0.5 text-[10px] font-semibold text-brand-mint">
              {t.pricing.toggle.save}
            </span>
          </button>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {pricingPlans.map((plan, i) => {
          const copy = t.pricing.plans[plan.id];
          const price = annual ? plan.annualPrice : plan.monthlyPrice;
          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={cn(
                "relative flex flex-col rounded-3xl p-8",
                plan.featured ? "glass border-brand-indigo/40 shadow-glow" : "glass"
              )}
            >
              {plan.featured && "featuredLabel" in copy && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-3 py-1 text-xs font-semibold text-white">
                  {copy.featuredLabel}
                </span>
              )}
              <h3 className="font-display text-lg font-semibold text-ink">{copy.name}</h3>
              <p className="mt-2 min-h-[3rem] text-sm text-ink-secondary">{copy.description}</p>

              <div className="mt-6">
                {price !== null ? (
                  <p className="font-display text-4xl font-semibold text-ink">
                    ${price.toLocaleString()}
                    <span className="text-base font-normal text-ink-muted">
                      /{t.pricing.toggle.monthly.toLowerCase()}
                    </span>
                  </p>
                ) : (
                  <p className="font-display text-4xl font-semibold text-ink">{copy.priceSuffix}</p>
                )}
                {annual && price !== null && (
                  <p className="mt-1 text-xs text-ink-muted">{t.pricing.toggle.billedAnnually}</p>
                )}
              </div>

              <Link
                href="/contact"
                className={cn(
                  "mt-6 w-full rounded-full py-3 text-center text-sm font-semibold transition-transform hover:scale-[1.02]",
                  plan.featured
                    ? "bg-brand-gradient text-white shadow-glow"
                    : "border border-white/15 bg-white/[0.03] text-ink"
                )}
              >
                {copy.cta}
              </Link>

              <ul className="mt-8 space-y-3">
                {copy.features.map((f) => (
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
    </div>
  );
}

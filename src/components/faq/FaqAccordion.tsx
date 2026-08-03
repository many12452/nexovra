"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

type CategoryKey = "general" | "pricingBilling" | "process" | "technical" | "support";
const categoryKeys: CategoryKey[] = ["general", "pricingBilling", "process", "technical", "support"];

export default function FaqAccordion() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CategoryKey | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered =
    activeCategory === "all"
      ? t.faq.items
      : t.faq.items.filter((f) => f.category === activeCategory);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          onClick={() => setActiveCategory("all")}
          className={cn(
            "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
            activeCategory === "all"
              ? "border-transparent bg-brand-gradient text-white"
              : "border-white/10 text-ink-secondary hover:text-ink"
          )}
        >
          {t.faq.categories.all}
        </button>
        {categoryKeys.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              activeCategory === cat
                ? "border-transparent bg-brand-gradient text-white"
                : "border-white/10 text-ink-secondary hover:text-ink"
            )}
          >
            {t.faq.categories[cat]}
          </button>
        ))}
      </div>

      <div className="mt-12 space-y-4">
        {filtered.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={faq.question} className="glass overflow-hidden rounded-2xl">
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-6 text-left"
              >
                <span className="font-display text-base font-semibold text-ink">
                  {faq.question}
                </span>
                <ChevronDown
                  size={18}
                  className={cn(
                    "shrink-0 text-ink-muted transition-transform duration-300",
                    isOpen && "rotate-180 text-brand-cyan"
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                  >
                    <p className="px-6 pb-6 text-sm leading-relaxed text-ink-secondary">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

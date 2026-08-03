"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioProjects, portfolioCategoryIds } from "@/components/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export default function PortfolioGrid() {
  const { t } = useLanguage();
  const [active, setActive] = useState<(typeof portfolioCategoryIds)[number]>("all");

  const filtered =
    active === "all"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.categoryId === active);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {portfolioCategoryIds.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active === cat
                ? "border-transparent bg-brand-gradient text-white"
                : "border-white/10 text-ink-secondary hover:text-ink"
            )}
          >
            {t.portfolio.categories[cat]}
          </button>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, i) => {
          const copy = t.portfolio.items[project.slug];
          return (
            <motion.div
              key={project.slug}
              id={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="group glass glass-hover flex h-full flex-col rounded-3xl p-7"
              >
                <div className="aspect-video w-full rounded-2xl bg-brand-gradient-soft" />
                <p className="eyebrow mt-6">{t.portfolio.categories[project.categoryId]}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                  {project.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                  {copy.summary}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                  <p className="text-xs font-medium text-brand-mint">{copy.metric}</p>
                  <ArrowUpRight
                    size={16}
                    className="text-ink-muted transition-colors group-hover:text-brand-cyan"
                  />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

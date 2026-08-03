"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { portfolioProjects } from "@/components/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

const featured = portfolioProjects.slice(0, 3);

export default function FeaturedWork() {
  const { t } = useLanguage();

  return (
    <section className="section container-px mx-auto max-w-7xl">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow={t.home.featuredWork.eyebrow}
          title={t.home.featuredWork.title}
          description={t.home.featuredWork.description}
        />
        <Link
          href="/portfolio"
          className="hidden shrink-0 items-center gap-1 text-sm font-medium text-brand-cyan md:flex"
        >
          {t.common.viewFullPortfolio} <ArrowRight size={14} />
        </Link>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {featured.map((project, i) => {
          const copy = t.portfolio.items[project.slug];
          return (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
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

      <div className="mt-10 flex justify-center md:hidden">
        <Link href="/portfolio" className="btn-secondary">
          {t.common.viewFullPortfolio}
        </Link>
      </div>
    </section>
  );
}

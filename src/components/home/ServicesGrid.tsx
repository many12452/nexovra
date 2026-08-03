"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/components/data/services";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export default function ServicesGrid() {
  const { t } = useLanguage();

  return (
    <section className="section container-px mx-auto max-w-7xl">
      <SectionHeading
        eyebrow={t.home.servicesSection.eyebrow}
        title={t.home.servicesSection.title}
        description={t.home.servicesSection.description}
      />

      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6">
        {services.map((service, i) => {
          const Icon = service.icon;
          const copy = t.services.items[service.slug];
          return (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={cn(
                "group",
                i === 0 && "md:col-span-4",
                i === 1 && "md:col-span-2",
                i === 2 && "md:col-span-2",
                i === 3 && "md:col-span-2",
                i === 4 && "md:col-span-2"
              )}
            >
              <Link
                href={`/services/${service.slug}`}
                className="glass glass-hover flex h-full flex-col justify-between rounded-3xl p-7 md:p-8"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient-soft">
                    <Icon size={20} className="text-brand-cyan" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                    {copy.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {copy.summary}
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-1 text-sm font-medium text-brand-cyan opacity-0 transition-opacity group-hover:opacity-100">
                  {t.common.learnMore} <ArrowUpRight size={14} />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

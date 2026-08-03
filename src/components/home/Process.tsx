"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

export default function Process() {
  const { t } = useLanguage();

  return (
    <section className="section container-px mx-auto max-w-7xl">
      <SectionHeading
        eyebrow={t.home.process.eyebrow}
        title={t.home.process.title}
        description={t.home.process.description}
      />

      <div className="relative mt-16">
        <div className="absolute left-[27px] top-0 hidden h-full w-px bg-line md:block rtl:left-auto rtl:right-[27px]" />
        <div className="space-y-10">
          {t.home.process.steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative flex flex-col gap-4 md:flex-row md:items-start md:gap-8"
            >
              <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-base-surface font-display text-sm font-semibold text-brand-cyan">
                {s.step}
              </div>
              <div className="glass rounded-2xl p-6 md:flex-1">
                <h3 className="font-display text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{s.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import { useLanguage } from "@/context/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const { t } = useLanguage();
  const hero = t.hero;

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20">
      <AnimatedBackground />
      <div className="container-px relative mx-auto max-w-7xl">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-ink-secondary"
        >
          <Sparkles size={14} className="text-brand-cyan" />
          {hero.badge}
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-4xl text-center font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl"
        >
          {hero.titleLine1}{" "}
          <span className="gradient-text">{hero.titleGradient}</span> {hero.titleLine2}
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mx-auto mt-6 max-w-2xl text-center text-lg text-ink-secondary md:text-xl"
        >
          {hero.subtitle}
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link href="/contact" className="btn-primary">
            {hero.ctaPrimary}
            <ArrowRight size={16} />
          </Link>
          <Link href="/services" className="btn-secondary">
            {hero.ctaSecondary}
          </Link>
        </motion.div>

        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mx-auto mt-20 grid max-w-3xl grid-cols-2 gap-8 border-t border-line pt-10 sm:grid-cols-4"
        >
          {hero.stats.map(([stat, label]) => (
            <div key={label} className="text-center">
              <p className="font-display text-2xl font-semibold text-ink md:text-3xl">{stat}</p>
              <p className="mt-1 text-xs text-ink-muted">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="container-px mx-auto max-w-7xl pb-24 md:pb-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl bg-brand-gradient p-12 text-center md:p-20"
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, white, transparent 35%)",
          }}
        />
        <h2 className="relative font-display text-3xl font-semibold text-white md:text-5xl">
          {t.cta.title}
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-white/85">{t.cta.body}</p>
        <div className="relative mt-8 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-base transition-transform hover:scale-[1.03]"
          >
            {t.cta.button} <ArrowRight size={16} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

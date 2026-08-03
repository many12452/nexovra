"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonialEntries } from "@/components/data/testimonials";
import { useLanguage } from "@/context/LanguageContext";

export default function Testimonials() {
  const { t } = useLanguage();
  const loop = [...testimonialEntries, ...testimonialEntries];

  return (
    <section className="section overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t.home.testimonialsSection.eyebrow}
          title={t.home.testimonialsSection.title}
          align="center"
          className="mx-auto"
        />
      </div>

      <div className="relative mt-14 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <motion.div
          className="flex w-max gap-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {loop.map((entry, i) => {
            const copy = t.testimonials.items[entry.id];
            return (
              <div
                key={`${entry.id}-${i}`}
                className="glass w-[360px] shrink-0 rounded-3xl p-7"
              >
                <Quote size={22} className="text-brand-cyan" />
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  &ldquo;{copy.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-line pt-4">
                  <p className="text-sm font-semibold text-ink">{entry.name}</p>
                  <p className="text-xs text-ink-muted">
                    {copy.role}, {entry.company}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

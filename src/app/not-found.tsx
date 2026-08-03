"use client";

import Link from "next/link";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <AnimatedBackground />
      <div className="container-px relative mx-auto max-w-lg text-center">
        <p className="font-display text-7xl font-bold gradient-text">{t.notFound.code}</p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-ink">{t.notFound.title}</h1>
        <p className="mt-3 text-sm text-ink-secondary">{t.notFound.body}</p>
        <Link href="/" className="btn-primary mt-8 inline-flex">
          {t.notFound.button}
        </Link>
      </div>
    </section>
  );
}

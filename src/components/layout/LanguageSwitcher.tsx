"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { languageMeta, type Language } from "@/lib/translations";
import { cn } from "@/lib/utils";

const options: Language[] = ["en", "ar"];

export default function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Change language"
        className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-white/20 hover:text-ink"
      >
        <Globe size={15} />
        <span className="uppercase tracking-wide">{language}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            role="listbox"
            className="glass absolute end-0 top-[calc(100%+10px)] z-50 w-44 overflow-hidden rounded-2xl p-1.5 shadow-card"
          >
            {options.map((lang) => {
              const meta = languageMeta[lang];
              const active = lang === language;
              return (
                <button
                  key={lang}
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    setLanguage(lang);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-start text-sm transition-colors",
                    active ? "bg-white/[0.06] text-ink" : "text-ink-secondary hover:bg-white/[0.04] hover:text-ink"
                  )}
                >
                  <span>{meta.nativeLabel}</span>
                  {active && <Check size={14} className="text-brand-cyan" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

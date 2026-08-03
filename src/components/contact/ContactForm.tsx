"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type Status = "idle" | "submitting" | "success";
type FormErrors = Partial<Record<"name" | "email" | "message", string>>;

export default function ContactForm() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FormErrors>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const nextErrors: FormErrors = {};
    if (!name) nextErrors.name = t.contact.form.errors.nameRequired;
    if (!email) {
      nextErrors.email = t.contact.form.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = t.contact.form.errors.emailInvalid;
    }
    if (!message) nextErrors.message = t.contact.form.errors.messageRequired;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    // Replace with a real API route / email service integration.
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setStatus("success");
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass flex flex-col items-center justify-center rounded-3xl p-12 text-center"
      >
        <CheckCircle2 size={40} className="text-brand-mint" />
        <h3 className="mt-4 font-display text-xl font-semibold text-ink">
          {t.contact.form.successTitle}
        </h3>
        <p className="mt-2 max-w-sm text-sm text-ink-secondary">{t.contact.form.successBody}</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="glass rounded-3xl p-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-xs font-medium text-ink-secondary">
            {t.contact.form.fullName}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder={t.contact.form.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand-cyan/50 focus:outline-none"
          />
          {errors.name && <p className="mt-1.5 text-xs text-state-error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="text-xs font-medium text-ink-secondary">
            {t.contact.form.workEmail}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder={t.contact.form.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand-cyan/50 focus:outline-none"
          />
          {errors.email && <p className="mt-1.5 text-xs text-state-error">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="company" className="text-xs font-medium text-ink-secondary">
            {t.contact.form.company}
          </label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder={t.contact.form.companyPlaceholder}
            className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand-cyan/50 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="budget" className="text-xs font-medium text-ink-secondary">
            {t.contact.form.estimatedBudget}
          </label>
          <select
            id="budget"
            name="budget"
            className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink focus:border-brand-cyan/50 focus:outline-none"
          >
            {t.contact.form.budgets.map((b) => (
              <option key={b} value={b} className="bg-base-surface">
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6">
        <span className="text-xs font-medium text-ink-secondary">{t.contact.form.projectType}</span>
        <div className="mt-3 flex flex-wrap gap-2">
          {t.contact.form.projectTypes.map((type) => (
            <label
              key={type}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-ink-secondary has-[:checked]:border-brand-cyan/50 has-[:checked]:text-ink"
            >
              <input type="checkbox" name="projectType" value={type} className="accent-brand-cyan" />
              {type}
            </label>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="message" className="text-xs font-medium text-ink-secondary">
          {t.contact.form.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder={t.contact.form.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand-cyan/50 focus:outline-none"
        />
        {errors.message && <p className="mt-1.5 text-xs text-state-error">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary mt-8 w-full disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> {t.contact.form.sending}
          </>
        ) : (
          t.contact.form.submit
        )}
      </button>
    </form>
  );
}

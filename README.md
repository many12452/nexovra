# Nexovra — Building the Future with AI.

Premium marketing website for **Nexovra**, an applied AI studio offering AI website
development, AI automation, custom SaaS development, AI agents, and business process
automation for startups and growing businesses.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

### Build for production

```bash
npm run build
npm run start
```

### Deploying

The project is pre-configured to deploy cleanly on **Vercel**:

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the repo into Vercel.
3. Vercel will auto-detect Next.js — no extra configuration required.

---

## Project structure

```
src/
├── app/                      # App Router pages
│   ├── layout.tsx            # Root layout, fonts, global SEO metadata
│   ├── page.tsx               # Home
│   ├── about/
│   ├── services/
│   │   ├── page.tsx           # Services hub
│   │   └── [slug]/page.tsx    # Dynamic service detail pages
│   ├── pricing/
│   ├── portfolio/
│   │   ├── page.tsx           # Portfolio hub with filtering
│   │   └── [slug]/page.tsx    # Dynamic project detail pages
│   ├── faq/
│   ├── contact/
│   ├── privacy-policy/
│   ├── terms-of-service/
│   ├── sitemap.ts             # Auto-generated sitemap.xml
│   ├── robots.ts              # robots.txt config
│   └── not-found.tsx          # Custom 404 page
├── components/
│   ├── layout/                # Navbar, Footer
│   ├── ui/                    # GlassCard, SectionHeading, AnimatedBackground
│   ├── home/                  # Hero, ServicesGrid, Process, FeaturedWork,
│   │                           Testimonials, PricingTeaser, CTASection
│   ├── pricing/                # PricingTable (monthly/annual toggle)
│   ├── portfolio/              # PortfolioGrid (category filtering)
│   ├── faq/                    # FaqAccordion (category filtering)
│   ├── contact/                # ContactForm
│   ├── legal/                  # LegalLayout (shared legal page shell)
│   └── data/                   # Centralized content: services, pricing,
│                                 portfolio, testimonials, FAQ
└── lib/
    └── utils.ts                # cn() class-merging helper
```

---

## Design system

| Token | Value |
|---|---|
| Background | `#05060A` |
| Surface | `#0D0F16` |
| Primary gradient | `#6C5CE7 → #00D2FF` |
| Accent mint | `#3EF7C4` |
| Display font | Sora |
| Body font | Inter |
| Mono font | JetBrains Mono |

All tokens live in `tailwind.config.ts` and `src/app/globals.css` — update them there to
re-theme the entire site consistently.

---

## Content editing

All copy that isn't page-specific prose lives in `src/components/data/`:

- `services.ts` — the five core services, their deliverables, and tech stacks
- `pricing.ts` — subscription plans and billing FAQ
- `portfolio.ts` — case study cards
- `testimonials.ts` — client quotes and the general FAQ list

Editing these files updates every page that references them (home teasers, hub pages, and
dynamic detail pages) automatically.

---

## Before going live — checklist

This project is production-ready in structure, but a few things need real data before
launch:

- [ ] Replace placeholder gradient blocks in Portfolio/Team sections with real photography
      and project screenshots.
- [ ] Wire `ContactForm.tsx` up to a real backend (API route, email service like Resend, or
      a CRM webhook) — it currently simulates a submission.
- [ ] Connect **Stripe Billing** for the subscription plans on the Pricing page (`PricingTable.tsx`
      links to `/contact` by default — swap for Stripe Checkout links or a Checkout session
      API route when ready).
- [ ] Have **Privacy Policy** and **Terms of Service** content reviewed by a lawyer — the
      included copy is a structural starting point, not legal advice.
- [ ] Set up real social links in `Footer.tsx`.
- [ ] Replace `og-image.png` and `icon.png`/`favicon.ico` in `/public` with final brand assets
      if you evolve the visual identity further (current versions are placeholders generated
      to match the brand palette).
- [ ] Update `metadataBase` / canonical URLs in `layout.tsx` and `sitemap.ts` if the final
      domain differs from `nexovra.net`.

---

## Future roadmap

- Client portal (project status, invoices, deliverables)
- First in-house SaaS product under `app.nexovra.net`, with Stripe subscriptions live
- Public API + developer docs subdomain
- Blog and Careers sections (CMS-connected)

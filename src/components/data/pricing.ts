export type PricingPlanId = "starter" | "professional" | "enterprise";

export type PricingPlan = {
  id: PricingPlanId;
  monthlyPrice: number | null;
  annualPrice: number | null;
  featured?: boolean;
};

// Human-readable copy (name, description, features) lives in translations.ts
// keyed by plan id, so the same structural data renders correctly in every
// supported language.
export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    monthlyPrice: 99,
    annualPrice: 82,
  },
  {
    id: "professional",
    monthlyPrice: 299,
    annualPrice: 249,
    featured: true,
  },
  {
    id: "enterprise",
    monthlyPrice: null,
    annualPrice: null,
  },
];

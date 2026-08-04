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
    monthlyPrice: 399,
    annualPrice: 331,
  },
  {
    id: "professional",
    monthlyPrice: 799,
    annualPrice: 663,
    featured: true,
  },
  {
    id: "enterprise",
    monthlyPrice: null,
    annualPrice: null,
  },
];

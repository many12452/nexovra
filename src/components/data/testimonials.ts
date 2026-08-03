export type TestimonialId =
  | "maya-chen"
  | "daniel-ruiz"
  | "priya-nair"
  | "tom-whitfield"
  | "sara-lindqvist";

export type TestimonialEntry = {
  id: TestimonialId;
  name: string;
  company: string;
};

// Name and company are proper nouns and stay unlocalized. The quote and
// role text live in translations.ts keyed by id.
export const testimonialEntries: TestimonialEntry[] = [
  { id: "maya-chen", name: "Maya Chen", company: "Northfield Capital" },
  { id: "daniel-ruiz", name: "Daniel Ruiz", company: "Opsloop" },
  { id: "priya-nair", name: "Priya Nair", company: "Hireloop AI" },
  { id: "tom-whitfield", name: "Tom Whitfield", company: "Billwise" },
  { id: "sara-lindqvist", name: "Sara Lindqvist", company: "Ledgerflow" },
];

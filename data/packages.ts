// Pricing has NOT been publicly confirmed by the client yet.
// All price fields use the literal "[SET PRICE]" placeholder — replace with
// real figures once confirmed. Do not invent numbers.

export type VehicleSize = "sedan" | "suv" | "truck";

export type Package = {
  slug: string;
  tier: "Basic" | "Premium" | "Platinum" | "Marine & Aircraft";
  duration: string;
  description: string;
  included: string[];
  prices: Partial<Record<VehicleSize, string>>;
  ctaLabel: string;
  featured?: boolean;
};

export const vehicleSizeLabels: Record<VehicleSize, string> = {
  sedan: "Sedan",
  suv: "SUV / Crossover",
  truck: "Truck / Van",
};

export const packages: Package[] = [
  {
    slug: "basic",
    tier: "Basic",
    duration: "~2 hours",
    description: "Exterior wash and interior vacuum — a fast refresh that keeps your vehicle looking its best.",
    included: ["Exterior hand wash", "Wheel & tire cleaning", "Interior vacuum", "Interior glass cleaning", "Tire shine"],
    prices: { sedan: "[SET PRICE]", suv: "[SET PRICE]", truck: "[SET PRICE]" },
    ctaLabel: "Book This Package",
  },
  {
    slug: "premium",
    tier: "Premium",
    duration: "~4 hours",
    description: "Everything in Basic, plus a full upholstery deep clean and short-term paint protection.",
    included: [
      "Everything in Basic",
      "Full upholstery & carpet sanitization",
      "Stain and odor treatment",
      "Short-term paint sealant",
      "Dashboard & trim detailing",
    ],
    prices: { sedan: "[SET PRICE]", suv: "[SET PRICE]", truck: "[SET PRICE]" },
    ctaLabel: "Book This Package",
    featured: true,
  },
  {
    slug: "platinum",
    tier: "Platinum",
    duration: "~7+ hours",
    description: "Our most complete detail — full interior and exterior with paint correction and long-term protection.",
    included: [
      "Everything in Premium",
      "Machine paint correction",
      "Long-term ceramic-grade protection",
      "Leather cleaning & conditioning",
      "Engine bay detailing",
    ],
    prices: { sedan: "[SET PRICE]", suv: "[SET PRICE]", truck: "[SET PRICE]" },
    ctaLabel: "Book This Package",
  },
  {
    slug: "marine-aircraft",
    tier: "Marine & Aircraft",
    duration: "By appointment",
    description: "Custom detailing for boats and aircraft, scoped and quoted after an in-person or photo assessment.",
    included: [
      "Hull / fuselage wash & decontamination",
      "Gel-coat or paint correction",
      "Cabin / cockpit interior detailing",
      "Chrome & metal polishing",
      "Protective sealant",
    ],
    prices: {},
    ctaLabel: "Request a Custom Quote",
  },
];

export const addOns: { name: string; note?: string }[] = [
  { name: "Pet hair removal" },
  { name: "Odor elimination" },
  { name: "Salt stain removal" },
  { name: "Headlight restoration" },
  { name: "Engine bay detailing" },
];

// TODO: confirm guarantee / rescheduling policy with client before publishing.
export const policyNote =
  "[SET POLICY: satisfaction guarantee / rescheduling terms — pending confirmation from LED Auto Detailing]";

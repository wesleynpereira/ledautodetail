export type Service = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  included: string[];
  icon: string; // key mapped to an inline icon in components/icons.tsx
  image: string;
  ctaLabel: string;
};

export const services: Service[] = [
  {
    slug: "wash-and-wax",
    name: "Wash & Wax",
    shortDescription: "A deep hand wash and premium wax for a lasting shine.",
    description:
      "Our signature Wash & Wax service is the foundation of every detail we perform. We hand wash your vehicle using pH-balanced soap and the two-bucket method to avoid swirl marks, then seal the paint with a premium wax for a deep, glossy finish that protects against the elements.",
    included: [
      "Two-bucket hand wash (swirl-free)",
      "Wheel & tire cleaning",
      "Bug and tar removal",
      "Premium wax sealant application",
      "Tire shine and trim dressing",
    ],
    icon: "wash",
    image: "/images/gallery/cars/wash-and-wax-1.jpg",
    ctaLabel: "Request Wash & Wax",
  },
  {
    slug: "paint-correction",
    name: "Paint Correction",
    shortDescription: "Machine polishing to remove swirls, scratches, and oxidation.",
    description:
      "Paint correction removes years of swirl marks, light scratches, water spots, and oxidation using professional-grade machine polishers and cutting compounds. The result is a mirror-like, showroom finish that reveals the true depth and color of your paint.",
    included: [
      "Paint inspection & swirl mapping",
      "Clay bar decontamination",
      "One or multi-stage machine polish",
      "Swirl, scratch & water spot removal",
      "Gloss-enhancing finishing polish",
    ],
    icon: "polish",
    image: "/images/gallery/cars/paint-correction-1.jpg",
    ctaLabel: "Request Paint Correction",
  },
  {
    slug: "interior-automotive-hygiene",
    name: "Interior & Automotive Hygiene",
    shortDescription: "Deep sanitization of seats, carpets, and every interior surface.",
    description:
      "A thorough interior detail that goes beyond vacuuming. We deep clean and sanitize upholstery, carpets, and hard surfaces, removing stains, odors, and allergens to leave your cabin feeling — and smelling — brand new.",
    included: [
      "Full interior vacuum (seats, carpets, trunk)",
      "Steam sanitization of upholstery & carpets",
      "Stain and odor treatment",
      "Leather cleaning & conditioning",
      "Dashboard, console & vent detailing",
      "Interior glass cleaning",
    ],
    icon: "sparkle",
    image: "/images/gallery/cars/interior-hygiene-1.jpg",
    ctaLabel: "Request Interior Detailing",
  },
  {
    slug: "ceramic-coating",
    name: "Ceramic Coating / Paint Protection",
    shortDescription: "Long-term protection with a hydrophobic, high-gloss finish.",
    description:
      "For clients who want lasting protection, we apply a professional-grade ceramic coating over corrected paint. It creates a hydrophobic, UV-resistant layer that keeps your vehicle glossy and protected between details.",
    included: [
      "Pre-coating paint correction (recommended)",
      "Surface prep & decontamination",
      "Professional ceramic coating application",
      "Cure time & aftercare guidance",
    ],
    icon: "shield",
    image: "/images/gallery/cars/ceramic-coating-1.jpg",
    ctaLabel: "Ask About Ceramic Coating",
  },
  {
    slug: "boat-aircraft-detailing",
    name: "Boat & Aircraft Detailing",
    shortDescription: "Specialized detailing for watercraft and aircraft — our signature difference.",
    description:
      "Beyond cars, LED Auto Detailing is one of the few detailers in Litchfield County equipped to care for boats and aircraft. From hull and gel-coat restoration to cockpit and cabin detailing, we bring the same precision and premium products to every surface you trust us with.",
    included: [
      "Hull / fuselage wash & decontamination",
      "Gel-coat or paint correction and polish",
      "Interior cabin/cockpit detailing",
      "Chrome, metal & trim polishing",
      "Protective sealant application",
    ],
    icon: "anchor",
    image: "/images/gallery/boats/placeholder.jpg",
    ctaLabel: "Request a Custom Quote",
  },
  {
    slug: "additional-services",
    name: "Additional Services",
    shortDescription: "Headlight restoration, engine bay cleaning, and more.",
    description:
      "Round out your detail with our à la carte add-on services — perfect for tackling specific problem areas without a full package.",
    included: [
      "Headlight restoration",
      "Engine bay cleaning",
      "Pet hair removal",
      "Odor elimination",
      "Salt stain & road grime removal",
    ],
    icon: "wrench",
    image: "/images/gallery/cars/additional-services-1.jpg",
    ctaLabel: "Ask About Add-Ons",
  },
];

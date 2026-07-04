// Confirmed real business data (Google Business Profile, verified 2026-07-03).
// Do not replace confirmed fields with placeholders. Fields still pending
// client confirmation are explicitly marked TODO below.

export const business = {
  name: "LED Auto Detailing",
  legalOwnerFirstName: "Leo", // referenced by name in real Google reviews
  tagline: "Auto, Aircraft & Boat Detailing",
  phoneDisplay: "(203) 628-3489",
  phoneHref: "tel:+12036283489",
  email: "info@ledautodetail.com", // TODO: confirm real inbox with client
  domain: "ledautodetail.com",
  address: {
    street: "435 South Main Street",
    city: "Thomaston",
    state: "CT",
    zip: "06787",
    full: "435 South Main Street, Thomaston, CT 06787",
  },
  // Approximate coordinates for Thomaston, CT town center — refine with exact
  // Google Place geocode if precision is required for the map embed.
  geo: {
    lat: 41.6748,
    lng: -73.0787,
  },
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
    { days: "Saturday", time: "8:00 AM – 1:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  hoursSchema: [
    { dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
    { dayOfWeek: ["Saturday"], opens: "08:00", closes: "13:00" },
  ],
  rating: {
    value: 5.0,
    count: 15,
    url: "https://www.google.com/search?q=Led+Auto+Detailing+Thomaston+CT+reviews", // TODO: replace with direct Place review URL once Place ID is confirmed
  },
  googleCid: "0x2a7d58ea0015629f:0xc1f3ff6bb03f4d97",
  // TODO: Google Place ID not yet confirmed — CID above is known, but the
  // Places API Place ID may need to be resolved separately for the reviews
  // widget / embed integration.
  googlePlaceId: null as string | null,
  serviceArea: ["Thomaston", "Naugatuck", "Waterbury", "Torrington", "Litchfield"],
  social: {
    instagram: {
      handle: "@ledautodetailing7",
      url: "https://www.instagram.com/ledautodetailing7/",
    },
  },
  description:
    "At LED Auto Detailing, we're passionate about taking care of your vehicle with the utmost attention to detail. We offer high-quality detailing services designed to restore and preserve the beauty of your car, boat, or aircraft. Our experienced team uses advanced techniques and top-quality products to deliver exceptional results — every time.",
} as const;

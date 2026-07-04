// Image sourcing note: real photos should be exported manually from
// @ledautodetailing7 on Instagram and from the LED Auto Detailing Google
// Business Profile photo gallery, then dropped into the matching
// /public/images/... folder using these exact filenames. Automated scraping
// of Instagram/Google Photos was not performed (login walls + ToS), so every
// entry below currently points at a placeholder until real files are added.

export type GalleryCategory = "before-after" | "cars" | "boats" | "aircraft" | "details";

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  caption: string;
  before?: string;
  after?: string;
  image?: string;
  isPlaceholder: boolean;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "ba-1",
    category: "before-after",
    caption: "Sedan paint correction — mirror finish reveal",
    before: "/images/before-after/sedan-1-before.jpg",
    after: "/images/before-after/sedan-1-after.jpg",
    isPlaceholder: true,
  },
  {
    id: "ba-2",
    category: "before-after",
    caption: "SUV full detail — interior & exterior",
    before: "/images/before-after/suv-1-before.jpg",
    after: "/images/before-after/suv-1-after.jpg",
    isPlaceholder: true,
  },
  {
    id: "ba-3",
    category: "before-after",
    caption: "Truck wash & wax — daily driver refresh",
    before: "/images/before-after/truck-1-before.jpg",
    after: "/images/before-after/truck-1-after.jpg",
    isPlaceholder: true,
  },
  {
    id: "ba-4",
    category: "before-after",
    caption: "Interior deep clean — upholstery restoration",
    before: "/images/before-after/interior-1-before.jpg",
    after: "/images/before-after/interior-1-after.jpg",
    isPlaceholder: true,
  },
  {
    id: "car-1",
    category: "cars",
    caption: "SUV detail finished",
    image: "/images/gallery/cars/suv-1.jpg",
    isPlaceholder: true,
  },
  {
    id: "car-2",
    category: "cars",
    caption: "Pickup truck detail finished",
    image: "/images/gallery/cars/truck-1.jpg",
    isPlaceholder: true,
  },
  {
    id: "car-3",
    category: "cars",
    caption: "Sedan detail finished",
    image: "/images/gallery/cars/sedan-1.jpg",
    isPlaceholder: true,
  },
  {
    id: "shop-1",
    category: "details",
    caption: "LED Auto Detailing shop front, Thomaston CT",
    image: "/images/shop/storefront.jpg",
    isPlaceholder: true,
  },
  {
    id: "boat-1",
    category: "boats",
    caption: "Boat detailing",
    image: "/images/gallery/boats/placeholder.jpg",
    isPlaceholder: true,
  },
  {
    id: "aircraft-1",
    category: "aircraft",
    caption: "Aircraft detailing",
    image: "/images/gallery/aircraft/placeholder.jpg",
    isPlaceholder: true,
  },
];

export const galleryCategoryLabels: Record<GalleryCategory, string> = {
  "before-after": "Before / After",
  cars: "Cars",
  boats: "Boats",
  aircraft: "Aircraft",
  details: "Details",
};

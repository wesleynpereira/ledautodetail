"use client";

import { useState } from "react";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { galleryCategoryLabels, galleryItems, type GalleryCategory } from "@/data/gallery";

const categories: (GalleryCategory | "all")[] = ["all", "before-after", "cars", "boats", "aircraft", "details"];

export function GalleryClient() {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");

  const filtered = filter === "all" ? galleryItems : galleryItems.filter((item) => item.category === filter);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              filter === cat
                ? "border-cyan bg-cyan/10 text-cyan"
                : "border-white/10 text-steel hover:border-cyan/40 hover:text-cyan"
            }`}
          >
            {cat === "all" ? "All" : galleryCategoryLabels[cat]}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) =>
          item.category === "before-after" ? (
            <div key={item.id} className="lg:col-span-1">
              <BeforeAfterSlider
                before={item.before!}
                after={item.after!}
                caption={item.caption}
                isPlaceholder={item.isPlaceholder}
              />
            </div>
          ) : (
            <div key={item.id} className="flex flex-col gap-2">
              <ImagePlaceholder label={item.caption} />
              <p className="text-center text-sm text-steel">{item.caption}</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

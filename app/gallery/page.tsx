import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { GalleryClient } from "./GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Before & after transformations, plus cars, boats, and aircraft detailed by LED Auto Detailing.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="section">
        <div className="container-page text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan">Gallery</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">See the Results</h1>
          <p className="mx-auto mt-4 max-w-2xl text-steel">
            Filter by category to see real transformations across cars, boats, and aircraft.
          </p>
        </div>
        <div className="container-page mt-12">
          <GalleryClient />
        </div>
      </section>
      <CTASection />
    </>
  );
}

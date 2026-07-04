import Link from "next/link";
import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import { PackageCard } from "@/components/PackageCard";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { GoogleReviewsBlock } from "@/components/GoogleReviewsBlock";
import { CTASection } from "@/components/CTASection";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { Icon } from "@/components/icons";
import { services } from "@/data/services";
import { packages } from "@/data/packages";
import { galleryItems } from "@/data/gallery";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Auto, Boat & Aircraft Detailing in Thomaston, CT",
  description:
    "5.0-star rated auto detailing in Thomaston, CT. We also detail boats and aircraft — a rare specialty in Litchfield County. Book your appointment today.",
};

const differentiators = [
  { icon: "sparkle" as const, title: "Personal, Local Care", text: "Owner-operated and hands-on — every vehicle gets Leo's personal attention, not an assembly line." },
  { icon: "shield" as const, title: "Professional-Grade Products", text: "We use advanced techniques and top-quality products for a finish that lasts." },
  { icon: "anchor" as const, title: "Auto, Boat & Aircraft", text: "One of the only detailers in the area equipped to handle cars, watercraft, and aircraft." },
  { icon: "check" as const, title: "Satisfaction Guaranteed", text: "We stand behind our work — your vehicle leaves looking its absolute best." },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Immediate social proof */}
      <section className="border-b border-white/10 py-8">
        <div className="container-page flex justify-center">
          <GoogleReviewsBlock compact />
        </div>
      </section>

      {/* Before/After — top conversion priority, shown early */}
      <section className="section">
        <div className="container-page">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl">See the Transformation</h2>
            <p className="mx-auto mt-3 max-w-2xl text-steel">
              Drag the slider to see real results from real LED Auto Detailing customers.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {galleryItems
              .filter((item) => item.category === "before-after")
              .map((item) => (
                <BeforeAfterSlider
                  key={item.id}
                  before={item.before!}
                  after={item.after!}
                  caption={item.caption}
                  isPlaceholder={item.isPlaceholder}
                />
              ))}
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="section border-t border-white/10">
        <div className="container-page">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="text-3xl sm:text-4xl">Our Services</h2>
              <p className="mt-2 text-steel">From a quick wash to full paint correction — auto, boat, and aircraft.</p>
            </div>
            <Link href="/services" className="btn-secondary shrink-0">
              View All Services
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} compact />
            ))}
          </div>
        </div>
      </section>

      {/* Package preview */}
      <section className="section border-t border-white/10">
        <div className="container-page">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl">Detailing Packages</h2>
            <p className="mx-auto mt-2 max-w-2xl text-steel">
              Clear pricing by vehicle size — no surprises, no hidden quotes.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.slice(0, 3).map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/packages" className="btn-primary">
              See All Packages & Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="section border-t border-white/10 bg-carbon/50">
        <div className="container-page">
          <h2 className="text-center text-3xl sm:text-4xl">Why Thomaston Trusts LED Auto Detailing</h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((d) => (
              <div key={d.title} className="card text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-electric/10 text-cyan">
                  <Icon name={d.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-base">{d.title}</h3>
                <p className="mt-2 text-sm text-steel">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section border-t border-white/10">
        <div className="container-page">
          <h2 className="text-center text-3xl sm:text-4xl">What Our Customers Say</h2>
          <div className="mt-10">
            <GoogleReviewsBlock />
          </div>
        </div>
      </section>

      {/* Instagram mini gallery */}
      <section className="section border-t border-white/10 bg-carbon/50">
        <div className="container-page">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="text-3xl sm:text-4xl">Follow Our Work</h2>
              <p className="mt-2 text-steel">{business.social.instagram.handle} on Instagram</p>
            </div>
            <a
              href={business.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary shrink-0"
            >
              Follow on Instagram
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <ImagePlaceholder key={i} label={`Instagram post ${i + 1}`} className="aspect-square" />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

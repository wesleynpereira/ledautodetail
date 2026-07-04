import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { Icon } from "@/components/icons";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet LED Auto Detailing — an owner-operated detailing shop in Thomaston, CT led by Leo, serving cars, boats, and aircraft across Litchfield County.",
};

const differentiators = [
  "Advanced techniques and professional-grade products on every job",
  "Careful, personal attention — Leo treats every vehicle like his own",
  "Experience with everyday drivers as well as collector and luxury vehicles",
  "One of the few local shops equipped to detail boats and aircraft",
];

export default function AboutPage() {
  return (
    <>
      <section className="section">
        <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan">About Us</p>
            <h1 className="mt-3 text-4xl sm:text-5xl">Owner-Operated. Detail-Obsessed.</h1>
            <p className="mt-5 text-steel">{business.description}</p>
            <p className="mt-4 text-steel">
              LED Auto Detailing is led by <span className="font-semibold text-white">Leo</span>, who
              built the shop on a simple idea: treat every car, boat, and aircraft with the same
              attention to detail he&apos;d want for his own. That personal, hands-on approach is what
              customers mention again and again in our reviews.
            </p>
            <p className="mt-4 text-steel">
              Based at 435 South Main Street in Thomaston, CT, we proudly serve clients throughout
              Litchfield County — including Naugatuck, Waterbury, Torrington, and Litchfield.
            </p>
          </div>
          <ImagePlaceholder label="Leo / team photo at the shop" className="aspect-[4/3]" />
        </div>
      </section>

      <section className="section border-t border-white/10 bg-carbon/50">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-2">
          <ImagePlaceholder label="Shop storefront — Thomaston, CT" className="aspect-[4/3]" />
          <div>
            <h2 className="text-3xl">What Sets Us Apart</h2>
            <ul className="mt-6 space-y-4">
              {differentiators.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-cyan" />
                  <span className="text-silver">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section border-t border-white/10">
        <div className="container-page grid grid-cols-1 gap-8 sm:grid-cols-2">
          <ImagePlaceholder label="Service van / mobile unit" className="aspect-[4/3]" />
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl">Serving Litchfield County</h2>
            <p className="mt-4 text-steel">
              From our shop in Thomaston, we serve drivers, boat owners, and aircraft owners across:
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {business.serviceArea.map((city) => (
                <span
                  key={city}
                  className="rounded-full border border-cyan/30 bg-carbon px-4 py-1.5 text-sm text-cyan"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection title="Ready to experience the LED difference?" />
    </>
  );
}

import type { Metadata } from "next";
import { PackageCard } from "@/components/PackageCard";
import { CTASection } from "@/components/CTASection";
import { packages, addOns, policyNote } from "@/data/packages";

export const metadata: Metadata = {
  title: "Detailing Packages & Pricing",
  description:
    "Detailing packages by vehicle size — Sedan, SUV/Crossover, and Truck/Van — plus custom quotes for boats and aircraft.",
};

export default function PackagesPage() {
  return (
    <>
      <section className="section">
        <div className="container-page text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan">Detailing Packages</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">Clear Pricing, No Surprises</h1>
          <p className="mx-auto mt-4 max-w-2xl text-steel">
            Every package lists exactly what&apos;s included and starting prices by vehicle size.
          </p>
        </div>

        <div className="container-page mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
      </section>

      <section className="section border-t border-white/10 bg-carbon/50">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl">Add-On Services</h2>
            <p className="mt-2 text-steel">Tack these onto any package.</p>
            <ul className="mt-6 space-y-3">
              {addOns.map((addon) => (
                <li key={addon.name} className="card flex items-center justify-between text-sm">
                  <span className="text-silver">{addon.name}</span>
                  <span className="font-display font-semibold text-cyan">[SET PRICE]</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl">Our Policy</h2>
            <div className="card mt-6 text-sm text-steel">{policyNote}</div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

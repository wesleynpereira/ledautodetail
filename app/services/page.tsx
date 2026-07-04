import type { Metadata } from "next";
import { ServiceCard } from "@/components/ServiceCard";
import { CTASection } from "@/components/CTASection";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Detailing Services",
  description:
    "Wash & wax, paint correction, interior sanitization, ceramic coating, and specialty boat & aircraft detailing — all available in Thomaston, CT.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="section">
        <div className="container-page text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan">Detailing Services</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">Every Detail, Done Right</h1>
          <p className="mx-auto mt-4 max-w-2xl text-steel">
            From a quick refresh to full paint correction — plus the specialty boat and aircraft
            detailing that sets us apart in Litchfield County.
          </p>
        </div>

        <div className="container-page mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <CTASection title="Not sure which service is right for you?" subtitle="Call us and we'll help you choose the right detail for your vehicle." />
    </>
  );
}

import Link from "next/link";
import { business } from "@/data/business";
import { Icon } from "@/components/icons";

export function CTASection({
  title = "Ready to make your vehicle look new again?",
  subtitle = `Serving Thomaston and surrounding Litchfield County towns — book your appointment today.`,
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="section">
      <div className="container-page">
        <div className="rounded-2xl border border-cyan/20 bg-grid-fade bg-graphite/60 px-6 py-12 text-center sm:px-12">
          <h2 className="text-2xl sm:text-3xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-steel">{subtitle}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={business.phoneHref} className="btn-primary gap-2">
              <Icon name="phone" className="h-5 w-5" />
              Book Now — {business.phoneDisplay}
            </a>
            <Link href="/packages" className="btn-secondary">
              View Packages
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import { business } from "@/data/business";
import { Icon } from "@/components/icons";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-grid-fade">
      <div className="container-page relative py-20 text-center sm:py-28">
        <p className="mx-auto w-fit rounded-full border border-cyan/30 bg-carbon px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan">
          Thomaston, CT &middot; Auto &middot; Boat &middot; Aircraft
        </p>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
          Make Your Vehicle <span className="text-cyan">Look New Again</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-steel sm:text-lg">
          Premium detailing for cars, boats, and aircraft — proudly serving Thomaston and Litchfield
          County. Personal, professional care with the results of a big-city detail shop.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href={business.phoneHref} className="btn-primary gap-2 text-base">
            <Icon name="phone" className="h-5 w-5" />
            Book Now
          </a>
          <Link href="/packages" className="btn-secondary text-base">
            View Packages
          </Link>
        </div>
      </div>
    </section>
  );
}

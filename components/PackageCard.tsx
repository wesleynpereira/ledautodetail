import Link from "next/link";
import { Icon } from "@/components/icons";
import { vehicleSizeLabels, type Package } from "@/data/packages";

export function PackageCard({ pkg }: { pkg: Package }) {
  const sizes = Object.entries(pkg.prices) as [keyof typeof vehicleSizeLabels, string][];

  return (
    <div
      className={`card flex flex-col ${
        pkg.featured ? "border-cyan/50 shadow-glow ring-1 ring-cyan/30" : ""
      }`}
    >
      {pkg.featured && (
        <span className="mb-3 w-fit rounded-full bg-electric-gradient px-3 py-1 text-xs font-bold uppercase tracking-wide text-midnight">
          Most Popular
        </span>
      )}
      <h3 className="text-xl">{pkg.tier}</h3>
      <p className="mt-1 text-xs uppercase tracking-wide text-cyan">{pkg.duration}</p>
      <p className="mt-3 text-sm text-steel">{pkg.description}</p>

      <ul className="mt-4 space-y-2">
        {pkg.included.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-silver">
            <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
            {item}
          </li>
        ))}
      </ul>

      {sizes.length > 0 ? (
        <div className="mt-6 space-y-1.5 border-t border-white/10 pt-4">
          {sizes.map(([size, price]) => (
            <div key={size} className="flex items-center justify-between text-sm">
              <span className="text-steel">{vehicleSizeLabels[size]}</span>
              <span className="font-display font-semibold text-white">{price}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6 border-t border-white/10 pt-4 text-sm text-steel">Custom quote after assessment</div>
      )}

      <Link href="/contact" className="btn-primary mt-6">
        {pkg.ctaLabel}
      </Link>
    </div>
  );
}

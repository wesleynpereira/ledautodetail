import { Icon, type IconKey } from "@/components/icons";
import type { Service } from "@/data/services";
import Link from "next/link";

export function ServiceCard({ service, compact = false }: { service: Service; compact?: boolean }) {
  return (
    <div id={service.slug} className="card flex scroll-mt-24 flex-col">
      <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-electric/10 text-cyan">
        <Icon name={service.icon as IconKey} className="h-6 w-6" />
      </span>
      <h3 className="mt-4 text-lg">{service.name}</h3>
      <p className="mt-2 text-sm text-steel">{compact ? service.shortDescription : service.description}</p>

      {!compact && (
        <ul className="mt-4 space-y-2">
          {service.included.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-silver">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
              {item}
            </li>
          ))}
        </ul>
      )}

      <Link
        href="/contact"
        className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-cyan hover:underline"
      >
        {service.ctaLabel} →
      </Link>
    </div>
  );
}

import Link from "next/link";
import { business } from "@/data/business";
import { services } from "@/data/services";
import { Icon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-carbon">
      <div className="container-page grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-lg font-bold text-white">
            LED Auto <span className="text-cyan">Detailing</span>
          </p>
          <p className="mt-3 text-sm text-steel">{business.description}</p>
          <a
            href={business.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm text-silver hover:text-cyan"
          >
            <Icon name="instagram" className="h-5 w-5" />
            {business.social.instagram.handle}
          </a>
        </div>

        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-wide text-white">Services</p>
          <ul className="mt-4 space-y-2 text-sm text-steel">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="hover:text-cyan">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-wide text-white">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-steel">
            <li className="flex items-start gap-2">
              <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
              <span>{business.address.full}</span>
            </li>
            <li className="flex items-center gap-2">
              <Icon name="phone" className="h-4 w-4 shrink-0 text-cyan" />
              <a href={business.phoneHref} className="hover:text-cyan">
                {business.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-wide text-white">Hours</p>
          <ul className="mt-4 space-y-2 text-sm text-steel">
            {business.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="text-silver">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="container-page flex flex-col items-center justify-between gap-2 text-xs text-steel sm:flex-row">
          <p>
            © {new Date().getFullYear()} LED Auto Detailing. All rights reserved.
          </p>
          <p>Thomaston, CT · Serving {business.serviceArea.slice(1).join(", ")} and beyond</p>
        </div>
      </div>
    </footer>
  );
}

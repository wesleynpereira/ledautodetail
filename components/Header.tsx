"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { business } from "@/data/business";
import { Icon } from "@/components/icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-midnight/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between sm:h-20">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold text-white sm:text-xl">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan/50 bg-carbon text-cyan">
            LD
          </span>
          <span>
            LED Auto <span className="text-cyan">Detailing</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition hover:text-cyan ${
                pathname === link.href ? "text-cyan" : "text-silver"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a href={business.phoneHref} className="btn-primary gap-2 !px-5 !py-2.5 text-sm">
            <Icon name="phone" className="h-4 w-4" />
            {business.phoneDisplay}
          </a>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-white lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.7}>
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-midnight lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-3 py-2.5 text-sm font-medium transition ${
                  pathname === link.href ? "bg-cyan/10 text-cyan" : "text-silver hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a href={business.phoneHref} className="btn-primary mt-2 gap-2 text-sm">
              <Icon name="phone" className="h-4 w-4" />
              Call {business.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

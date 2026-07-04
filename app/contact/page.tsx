import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";
import { GoogleReviewsBlock } from "@/components/GoogleReviewsBlock";
import { Icon } from "@/components/icons";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact LED Auto Detailing in Thomaston, CT. Call (203) 628-3489 or send a request — auto, boat, and aircraft detailing.",
};

const mapQuery = encodeURIComponent(business.address.full);

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container-page text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan">Contact</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">Let&apos;s Get Your Vehicle Looking New</h1>
      </div>

      <div className="container-page mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <ContactForm />

        <div className="space-y-6">
          <div className="card space-y-4">
            <div className="flex items-start gap-3">
              <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
              <div>
                <p className="font-semibold text-white">Address</p>
                <p className="text-sm text-steel">{business.address.full}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Icon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
              <div>
                <p className="font-semibold text-white">Phone</p>
                <a href={business.phoneHref} className="text-sm text-cyan hover:underline">
                  {business.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
              <div>
                <p className="font-semibold text-white">Hours</p>
                <ul className="text-sm text-steel">
                  {business.hours.map((h) => (
                    <li key={h.days}>
                      {h.days}: {h.time}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Icon name="instagram" className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
              <div>
                <p className="font-semibold text-white">Instagram</p>
                <a
                  href={business.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-cyan hover:underline"
                >
                  {business.social.instagram.handle}
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10">
            <iframe
              title="LED Auto Detailing location map"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-72 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      <div className="container-page mt-16 text-center">
        <h2 className="text-2xl">Our Reviews</h2>
        <p className="mt-2 text-steel">
          {/* TODO: replace this block with a live Elfsight/EmbedSocial widget or Google Places API
              call once a Place ID (CID known: {business.googleCid}) is confirmed. */}
          Real ratings and reviews pulled from our Google Business Profile.
        </p>
        <div className="mt-6 flex justify-center">
          <GoogleReviewsBlock />
        </div>
      </div>
    </section>
  );
}

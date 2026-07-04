import { business } from "@/data/business";
import { StarRating } from "@/components/StarRating";
import { TestimonialCard } from "@/components/TestimonialCard";
import { testimonials } from "@/data/testimonials";

export function GoogleReviewsBlock({ compact = false }: { compact?: boolean }) {
  return (
    <div>
      <a
        href={business.rating.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 rounded-full border border-cyan/30 bg-carbon px-5 py-3 transition hover:border-cyan/60"
      >
        <StarRating rating={business.rating.value} className="h-5 w-5" />
        <span className="font-display text-lg font-bold text-white">{business.rating.value.toFixed(1)}</span>
        <span className="text-sm text-steel">
          ({business.rating.count} Google reviews) — see all reviews
        </span>
      </a>
      {!compact && (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} testimonial={t} />
          ))}
        </div>
      )}
    </div>
  );
}

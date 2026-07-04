import { StarRating } from "@/components/StarRating";
import type { Testimonial } from "@/data/testimonials";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="card flex h-full flex-col justify-between">
      <StarRating rating={testimonial.rating} />
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-silver">
        &ldquo;{testimonial.text}&rdquo;
      </blockquote>
      <figcaption className="mt-4 font-display text-sm font-semibold text-white">
        {testimonial.name}
        <span className="ml-2 text-xs font-normal text-steel">Google review</span>
      </figcaption>
    </figure>
  );
}

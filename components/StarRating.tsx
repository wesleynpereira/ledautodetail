import { Icon } from "@/components/icons";

export function StarRating({ rating, className = "h-4 w-4" }: { rating: number; className?: string }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(rating));
  return (
    <div className="flex items-center gap-0.5 text-cyan" aria-label={`${rating} out of 5 stars`}>
      {stars.map((filled, i) => (
        <Icon key={i} name="star" className={`${className} ${filled ? "fill-current" : "opacity-30"}`} />
      ))}
    </div>
  );
}

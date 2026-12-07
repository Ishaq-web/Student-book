import { Star } from "lucide-react";

interface BookRatingProps {
  rating: number;
  reviewCount?: number;
}

export function BookRating({ rating, reviewCount }: BookRatingProps) {
  return (
    <div className="flex items-center gap-1.5 text-sm">
      <Star className="h-4 w-4 fill-accent text-accent" aria-hidden />
      <span className="font-semibold text-primary-text">{rating.toFixed(1)}</span>
      {typeof reviewCount === "number" ? (
        <span className="text-slate-500">({reviewCount} reviews)</span>
      ) : null}
    </div>
  );
}

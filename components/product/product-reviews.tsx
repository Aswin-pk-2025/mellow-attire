import type { Review } from "@/lib/types";
import { Rating } from "@/components/ui/rating";

export function ProductReviews({
  reviews,
  rating,
  count,
}: {
  reviews: Review[];
  rating: number;
  count: number;
}) {
  return (
    <section className="border-t border-border py-14">
      <div className="grid gap-10 md:grid-cols-[280px_1fr]">
        <div>
          <h2 className="font-serif text-3xl font-light">Reviews</h2>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-serif text-5xl text-gold">{rating.toFixed(1)}</span>
            <div>
              <Rating value={rating} />
              <p className="mt-1 text-xs text-muted-foreground">Based on {count} reviews</p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {reviews.length === 0 && (
            <p className="text-sm text-muted-foreground">No reviews yet — be the first.</p>
          )}
          {reviews.map((r) => (
            <div key={r.id} className="border-b border-border pb-6 last:border-0">
              <Rating value={r.rating} />
              <h3 className="mt-2 font-serif text-lg">{r.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              <p className="mt-3 text-xs uppercase tracking-luxe text-muted-foreground">
                {r.author} · {new Date(r.createdAt).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

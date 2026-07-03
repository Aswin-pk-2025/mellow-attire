import type { Testimonial } from "@/lib/types";
import { Rating } from "@/components/ui/rating";
import { Reveal } from "@/components/ui/reveal";

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section className="container-luxe py-20 md:py-28">
      <div className="mb-14 text-center">
        <p className="eyebrow">In Their Words</p>
        <h2 className="mt-2 font-serif text-4xl font-light md:text-5xl">
          Loved by a considered few
        </h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {items.map((t, i) => (
          <Reveal key={t.id} delay={i * 0.06}>
            <figure className="flex h-full flex-col justify-between rounded-md border border-border bg-card p-6">
              <div>
                <Rating value={t.rating} />
                <blockquote className="mt-4 font-serif text-lg leading-relaxed">
                  “{t.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-6 text-xs uppercase tracking-luxe text-muted-foreground">
                {t.author} · {t.location}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

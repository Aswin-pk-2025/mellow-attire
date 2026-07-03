import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { Newsletter } from "@/components/layout/newsletter";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story of Mellow Attire — quiet luxury, considered craftsmanship, and a commitment to timeless, sustainable fashion.",
  alternates: { canonical: "/about" },
};

const TIMELINE = [
  { year: "2019", text: "Mellow Attire is founded on a single linen shirt and a quiet idea." },
  { year: "2021", text: "Our first atelier opens in Kochi, working with local master tailors." },
  { year: "2023", text: "We commit fully to traceable, natural fibres across every collection." },
  { year: "2026", text: "Today — a considered wardrobe worn beyond trends, across India." },
];

const TEAM = [
  { name: "Aarav Menon", role: "Founder & Creative Director", img: "1500648767791-00dcc994a43e" },
  { name: "Isha Kapoor", role: "Head of Design", img: "1494790108377-be9c29b29330" },
  { name: "Dev Sharma", role: "Head of Craft", img: "1507003211169-0a1dd7228f2d" },
];

const FAQ = [
  { q: "How do I place an order?", a: "Add pieces to your bag and check out via WhatsApp — our concierge confirms availability and guides you through the rest." },
  { q: "What is your return policy?", a: "Unworn pieces with tags can be returned within 14 days. Start a return through WhatsApp or your account." },
  { q: "Are your materials sustainable?", a: "We use traceable natural fibres — linen, merino, organic cotton — chosen for longevity and lower impact." },
  { q: "Do you ship across India?", a: "Yes. Delivery takes 3–7 days, with complimentary shipping over ₹4,999." },
];

const img = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
        <Image
          src={img("1441984904996-e0b6ba687e04", 1600)}
          alt="Mellow Attire"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="container-luxe relative flex h-full flex-col items-center justify-center text-center text-ivory">
          <p className="text-xs uppercase tracking-luxe text-gold">Our Story</p>
          <h1 className="mt-3 max-w-3xl font-serif text-5xl font-light md:text-6xl">
            Wear Beyond Trends
          </h1>
        </div>
      </section>

      {/* Story / Mission / Vision */}
      <section className="container-luxe grid gap-12 py-20 md:grid-cols-3 md:py-28">
        {[
          { title: "Our Story", body: "Mellow Attire began with a conviction that true luxury is quiet — felt in the weight of a fabric and the years a garment stays in your life." },
          { title: "Our Mission", body: "To craft considered, enduring pieces that free you from the churn of trends and let you dress with calm intention." },
          { title: "Our Vision", body: "A world where a wardrobe is small, meaningful, and made to last — where less is quietly, confidently more." },
        ].map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <div className="space-y-3">
              <h2 className="font-serif text-2xl">{c.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{c.body}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Craftsmanship */}
      <section id="craftsmanship" className="bg-muted">
        <div className="container-luxe grid items-center gap-12 py-20 md:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-md">
              <Image src={img("1556905055-8f358a7a47b2")} alt="Craftsmanship" fill className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5">
              <p className="eyebrow">Our Craftsmanship</p>
              <h2 className="font-serif text-4xl font-light">Made by hand, made to last</h2>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Every Mellow piece passes through the hands of master tailors who
                have spent decades perfecting a single seam. We choose slow,
                deliberate making over volume — because quality is felt, not rushed.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sustainability + Quality */}
      <section id="sustainability" className="container-luxe grid gap-12 py-20 md:grid-cols-2 md:py-28">
        <Reveal>
          <div className="space-y-4">
            <p className="eyebrow">Sustainability</p>
            <h2 className="font-serif text-3xl font-light">Lighter on the earth</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Traceable natural fibres, low-impact dyeing, and made-to-last
              construction. We'd rather you buy one piece for a decade than ten
              for a season.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="space-y-4">
            <p className="eyebrow">Quality Promise</p>
            <h2 className="font-serif text-3xl font-light">Guaranteed, quietly</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              If a garment doesn't meet our standard, it won't reach you. And if
              it ever falls short in your hands, our concierge will make it right.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Timeline */}
      <section className="bg-ink text-ivory">
        <div className="container-luxe py-20 md:py-28">
          <p className="text-xs uppercase tracking-luxe text-gold">Our Journey</p>
          <h2 className="mt-2 font-serif text-4xl font-light">A considered timeline</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.08}>
                <div className="border-t border-gold/40 pt-4">
                  <p className="font-serif text-3xl text-gold">{t.year}</p>
                  <p className="mt-2 text-sm text-ivory/70">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container-luxe py-20 md:py-28">
        <div className="mb-12 text-center">
          <p className="eyebrow">The Makers</p>
          <h2 className="mt-2 font-serif text-4xl font-light">Meet the atelier</h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <div className="text-center">
                <div className="relative mx-auto aspect-[3/4] overflow-hidden rounded-md bg-muted">
                  <Image src={img(m.img)} alt={m.name} fill className="object-cover" />
                </div>
                <h3 className="mt-4 font-serif text-xl">{m.name}</h3>
                <p className="text-xs uppercase tracking-luxe text-muted-foreground">{m.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border">
        <div className="container-luxe grid gap-10 py-20 md:grid-cols-[280px_1fr] md:py-28">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="mt-2 font-serif text-4xl font-light">FAQ</h2>
          </div>
          <div className="divide-y divide-border">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-serif text-lg">
                  {f.q}
                  <span className="text-gold transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}

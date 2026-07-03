import { Leaf, Ruler, ShieldCheck, Truck } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const ITEMS = [
  {
    icon: Ruler,
    title: "Considered Craft",
    body: "Every seam, button, and hem is finished by hand-trained makers for a garment that lasts.",
  },
  {
    icon: Leaf,
    title: "Responsible Fibres",
    body: "Natural, traceable materials — linen, merino, and organic cotton — chosen to tread lightly.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Promise",
    body: "If a piece doesn't meet our standard, neither should it meet yours. Guaranteed.",
  },
  {
    icon: Truck,
    title: "Care, Delivered",
    body: "Complimentary shipping over ₹4,999 and a personal WhatsApp concierge for every order.",
  },
];

export function WhyChoose() {
  return (
    <section className="container-luxe py-20 md:py-28">
      <div className="mb-14 text-center">
        <p className="eyebrow">Why Mellow Attire</p>
        <h2 className="mt-2 font-serif text-4xl font-light md:text-5xl">
          Luxury, quietly considered
        </h2>
      </div>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08}>
            <div className="space-y-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold">
                <item.icon size={22} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

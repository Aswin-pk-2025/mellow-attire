export function LegalLayout({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <div className="container-luxe max-w-3xl py-14 md:py-20">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-3 font-serif text-4xl font-light md:text-5xl">{title}</h1>
      <p className="mt-2 text-xs text-muted-foreground">Last updated: {updated}</p>

      <div className="mt-10 space-y-10">
        {sections.map((s) => (
          <section key={s.heading} className="space-y-3">
            <h2 className="font-serif text-2xl">{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i} className="text-sm leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

export function ContentPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <section className="page-container py-14 sm:py-24">
      <div className="max-w-3xl">
        <p className="eyebrow mb-7">{eyebrow}</p>
        <h1 className="font-serif text-5xl leading-[1.08] tracking-[-0.045em] sm:text-6xl">{title}</h1>
        <p className="mt-8 max-w-xl text-base leading-8 text-muted">{intro}</p>
      </div>
      <div className="mt-16 max-w-3xl border-t border-mist">{children}</div>
    </section>
  );
}

export function ContentSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-5 border-b border-mist py-9 sm:grid-cols-[190px_1fr]">
      <h2 className="text-sm uppercase tracking-[0.14em]">{title}</h2>
      <div className="space-y-4 text-sm leading-7 text-muted">{children}</div>
    </section>
  );
}

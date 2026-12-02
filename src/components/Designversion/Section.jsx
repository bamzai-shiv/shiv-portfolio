

export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl border-t border-[var(--line)] px-5 py-16">
      <h2 className="reveal max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <div className="reveal mt-8">{children}</div>
    </section>
  );
}

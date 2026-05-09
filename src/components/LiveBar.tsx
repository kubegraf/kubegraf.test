const STATS = [
  { v: "184,712", k: "decisions / 24h", c: "text-cyan-2" },
  { v: "49s", k: "median MTTR", c: "text-emerald-2" },
  { v: "94%", k: "auto-resolved · prod", c: "text-violet-2" },
  { v: "0", k: "outbound ports · agent", c: "text-amber-2" },
  { v: "SOC 2", k: "Type II · annual", c: "text-cyan-2" },
];

export default function LiveBar() {
  return (
    <section className="border-y border-rule bg-bg-2/60">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-10 gap-y-4 px-5 py-6 sm:px-8">
        {STATS.map((s) => (
          <div key={s.k} className="flex items-baseline gap-3">
            <span className={`font-mono text-[28px] font-extrabold leading-none ${s.c}`}>{s.v}</span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">{s.k}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

interface Big { v: string; suf?: string; k: string; sub: string; tone: string }

const NUMS: Big[] = [
  { v: "−84", suf: "%", k: "MTTR REDUCTION", sub: "Median across 412 prod clusters · last 90 days", tone: "from-cyan-2 via-violet-2 to-fuchsia" },
  { v: "94", suf: "%", k: "AUTO-RESOLVED", sub: "Without an engineer touching kubectl. Approval-gated.", tone: "from-violet-2 via-fuchsia to-amber" },
  { v: "0", k: "INBOUND PORTS", sub: "Agent never accepts a connection. Ever.", tone: "from-amber via-emerald-2 to-cyan-2" },
];

export default function NumberCanvas() {
  return (
    <section id="numbers" className="relative isolate overflow-hidden border-y border-rule py-28 sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-overlay opacity-50" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">// numbers</span>
          <h2 className="mt-3 text-[36px] leading-[1.04] tracking-[-0.025em] sm:text-[56px]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
            Three numbers worth{" "}
            <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-ink-muted">printing.</span>
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {NUMS.map((n, i) => (
            <article key={n.k} className="group relative overflow-hidden rounded-3xl glass p-8" style={{ minHeight: 320 }}>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-muted">{n.k}</div>
              <div className="mt-6 flex items-baseline gap-2">
                <span
                  className={`bg-gradient-to-br ${n.tone} bg-clip-text text-[140px] leading-[0.85] tracking-[-0.04em] text-transparent count-up sm:text-[180px]`}
                  style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 800", animationDelay: `${i * 100}ms` }}
                >
                  {n.v}
                </span>
                {n.suf && (
                  <span className={`bg-gradient-to-br ${n.tone} bg-clip-text text-[42px] text-transparent`} style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 600" }}>
                    {n.suf}
                  </span>
                )}
              </div>
              <p className="mt-auto pt-8 text-[14px] leading-relaxed text-ink-muted">{n.sub}</p>

              <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full opacity-30 blur-3xl ring-spin">
                <span className="block h-full w-full rounded-full" style={{ background: `conic-gradient(from 0deg, #22d3ee, #8b5cf6, #d946ef, #f59e0b, #22d3ee)` }} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

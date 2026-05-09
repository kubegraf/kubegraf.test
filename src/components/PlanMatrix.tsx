interface Plan { name: string; price: string; sub: string; lines: { k: string; v: string }[]; cta: string; star?: boolean }

const PLANS: Plan[] = [
  { name: "Starter", price: "$0", sub: "1 cluster · sandbox + prod", lines: [
    { k: "clusters", v: "1" },
    { k: "decisions / mo", v: "5,000" },
    { k: "audit retention", v: "30 days" },
    { k: "support", v: "community" },
  ], cta: "Start free" },
  { name: "Pro", price: "$499", sub: "/ month · for SRE teams", lines: [
    { k: "clusters", v: "5" },
    { k: "decisions / mo", v: "100,000" },
    { k: "audit retention", v: "1 year" },
    { k: "support", v: "email · 1d" },
  ], cta: "Start trial", star: true },
  { name: "Business", price: "$2,499", sub: "/ month · platform teams", lines: [
    { k: "clusters", v: "25" },
    { k: "decisions / mo", v: "1,000,000" },
    { k: "audit retention", v: "3 years" },
    { k: "support", v: "priority · slack" },
  ], cta: "Choose Business" },
  { name: "Enterprise", price: "Custom", sub: "self-host · air-gapped", lines: [
    { k: "clusters", v: "unlimited" },
    { k: "decisions / mo", v: "unlimited" },
    { k: "audit retention", v: "custom" },
    { k: "support", v: "24/7 · SA" },
  ], cta: "Talk to sales" },
];

export default function PlanMatrix() {
  return (
    <section id="plans" className="relative border-t border-rule bg-bg-2/40 py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-2">// plans</span>
          <h2 className="mt-3 text-[34px] font-extrabold leading-[1.04] tracking-[-0.025em] sm:text-[52px]">
            Pay for clusters,{" "}
            <span className="bg-gradient-to-r from-cyan-2 to-violet-2 bg-clip-text text-transparent">not for seats.</span>
          </h2>
          <p className="mt-3 max-w-prose text-[14.5px] text-ink-muted">
            Annual contracts: 20% off. Self-host on Enterprise · same surface, your infra. Decision = one signed action through the loop.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <article key={p.name} className={`relative overflow-hidden rounded-xl border p-6 ${p.star ? "border-cyan bg-bg shadow-[0_30px_60px_-20px_rgba(34,211,238,0.40)]" : "border-rule bg-bg"}`}>
              {p.star && <span className="absolute right-5 top-5 rounded-sm bg-cyan/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-2">Most chosen</span>}
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">{p.name}</div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="font-mono text-[36px] font-extrabold tracking-[-0.02em]">{p.price}</span>
                <span className="text-[12.5px] text-ink-muted">{p.sub}</span>
              </div>
              <dl className="mt-5 divide-y divide-rule">
                {p.lines.map((l) => (
                  <div key={l.k} className="grid grid-cols-2 py-2 text-[12.5px]">
                    <dt className="text-ink-muted">{l.k}</dt>
                    <dd className="text-right font-mono">{l.v}</dd>
                  </div>
                ))}
              </dl>
              <a href="#cta" className={`mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-md py-2.5 text-[13px] font-bold ${p.star ? "bg-cyan text-bg hover:bg-cyan-2" : "border border-rule-stronger bg-bg-3 hover:bg-bg-4"}`}>
                {p.cta} →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

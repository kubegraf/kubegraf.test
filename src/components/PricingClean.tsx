interface Plan { name: string; price: string; sub: string; lines: string[]; cta: string; star?: boolean }

const PLANS: Plan[] = [
  { name: "Starter", price: "$0", sub: "1 cluster · sandbox + prod", lines: ["5K decisions / mo", "Single cluster", "30-day audit retention", "Community support"], cta: "Start free" },
  { name: "Pro", price: "$499", sub: "/ month · for SRE teams", lines: ["100K decisions / mo", "Up to 5 clusters", "1-year audit retention", "Email support · 1 day"], cta: "Start trial", star: true },
  { name: "Business", price: "$2,499", sub: "/ month · platform teams", lines: ["1M decisions / mo", "Up to 25 clusters", "3-year audit retention", "Priority · slack channel"], cta: "Choose Business" },
  { name: "Enterprise", price: "Custom", sub: "self-host · air-gap · BYOK", lines: ["Unlimited", "Unlimited clusters", "Custom retention", "24/7 + solution architect"], cta: "Talk to sales" },
];

export default function PricingClean() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-2">// pricing</span>
          <h2 className="mt-3 text-[36px] leading-[1.04] tracking-[-0.025em] sm:text-[56px]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
            Pay for clusters.{" "}
            <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-ink-muted">Not for seats.</span>
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <article key={p.name} className={`relative overflow-hidden rounded-3xl p-7 ${p.star ? "border border-cyan glass shadow-[0_30px_80px_-30px_rgba(34,211,238,0.40)]" : "glass"}`}>
              {p.star && (<span className="absolute right-5 top-5 rounded-full bg-cyan/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-2 ring-1 ring-cyan/30">Most chosen</span>)}
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">{p.name}</div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-[40px] leading-none tracking-[-0.025em]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>{p.price}</span>
              </div>
              <p className="mt-1 text-[12.5px] text-ink-muted">{p.sub}</p>
              <ul className="mt-6 space-y-2.5">
                {p.lines.map((l) => (
                  <li key={l} className="flex items-start gap-2 text-[13.5px]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-none text-cyan-2"><path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {l}
                  </li>
                ))}
              </ul>
              <a href="#cta" className={`mt-7 inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-[13.5px] font-semibold ${p.star ? "bg-cyan text-bg hover:bg-cyan-2" : "border border-rule-stronger bg-bg-3 hover:bg-bg-4"}`}>
                {p.cta} →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

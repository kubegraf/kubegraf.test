interface Row { label: string; kg: string; trad: string; diy: string }

const ROWS: Row[] = [
  { label: "Time to first auto-resolve", kg: "5 min · helm install", trad: "Weeks · pro services", diy: "Months · 2 engineers" },
  { label: "Reasoning surface", kg: "Pods · events · deploys · logs · services", trad: "Logs · metrics", diy: "Runbooks · grep" },
  { label: "Action gating", kg: "Human or OPA · HMAC-signed", trad: "n/a · alerts only", diy: "Slack thread → kubectl" },
  { label: "Audit trail", kg: "Tamper-evident · ledger 8412+", trad: "Per-tool, fragmented", diy: "Slack history" },
  { label: "Self-host / air-gap", kg: "Yes · same surface", trad: "Often no", diy: "By definition" },
  { label: "Pricing model", kg: "Per cluster · per decision", trad: "Per host · per ingest GB", diy: "Engineering hours" },
];

export default function Comparison() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">// vs the rest</span>
          <h2 className="mt-3 text-[36px] leading-[1.04] tracking-[-0.025em] sm:text-[56px]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
            How KubeGraf differs from{" "}
            <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-ink-muted">the status quo.</span>
          </h2>
        </div>

        <div className="overflow-hidden rounded-2xl border border-rule-strong bg-bg-2">
          <div className="grid grid-cols-1 sm:grid-cols-[1.4fr_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <div className="border-b border-rule px-5 py-3 sm:border-r sm:border-b font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">capability</div>
            <div className="border-b border-rule px-5 py-3 sm:border-r sm:border-b font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-2 bg-cyan/5">KubeGraf</div>
            <div className="border-b border-rule px-5 py-3 sm:border-r sm:border-b font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">Datadog · NR</div>
            <div className="border-b border-rule px-5 py-3 sm:border-b font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">DIY scripts</div>

            {ROWS.map((r, i) => (
              <div key={r.label} className="contents">
                <div className={`px-5 py-4 text-[14px] font-medium sm:border-r sm:border-rule ${i < ROWS.length - 1 ? "border-b border-rule" : ""}`}>
                  {r.label}
                </div>
                <div className={`bg-cyan/5 px-5 py-4 text-[13.5px] sm:border-r sm:border-rule ${i < ROWS.length - 1 ? "border-b border-rule" : ""}`}>
                  <span className="text-cyan-2">●</span> <span className="ml-1">{r.kg}</span>
                </div>
                <div className={`px-5 py-4 text-[13.5px] text-ink-muted sm:border-r sm:border-rule ${i < ROWS.length - 1 ? "border-b border-rule" : ""}`}>
                  {r.trad}
                </div>
                <div className={`px-5 py-4 text-[13.5px] text-ink-muted ${i < ROWS.length - 1 ? "border-b border-rule" : ""}`}>
                  {r.diy}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function BentoFeatures() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet-2">// platform</span>
          <h2 className="mt-3 text-[36px] leading-[1.04] tracking-[-0.025em] sm:text-[56px]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
            What it does.{" "}
            <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-ink-muted">All of it.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-6 md:auto-rows-[180px]">
          {/* AI reasoner — wide */}
          <article className="group relative overflow-hidden rounded-3xl glass p-7 md:col-span-4 md:row-span-2">
            <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-cyan/20 blur-3xl" />
            <div className="absolute inset-0 grid-overlay opacity-30" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-cyan/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-2">
                Reasoning
              </span>
              <h3 className="mt-5 text-[28px] leading-[1.1] tracking-[-0.02em] sm:text-[40px]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
                Find the cause.{" "}
                <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-aurora">Cite the evidence.</span>
              </h3>
              <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-ink-muted">
                The reasoner correlates pods, events, deploys, services and logs into a temporal causal graph — and ranks candidates with confidence scores. Every answer cites the exact metric window and log line that proves it.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["96% confidence", "184 signals", "200ms p99", "no hallucinations"].map((t) => (
                  <span key={t} className="rounded-full border border-rule-stronger bg-bg-3 px-2.5 py-1 font-mono text-[10.5px] text-ink-muted">{t}</span>
                ))}
              </div>
            </div>
          </article>

          {/* SafeFix proposal — tall */}
          <article className="group relative overflow-hidden rounded-3xl glass p-6 md:col-span-2 md:row-span-2">
            <div className="absolute -top-12 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-violet/30 blur-3xl" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-violet/40 bg-violet/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-violet-2">
                SafeFix™
              </span>
              <h3 className="mt-5 text-[24px] leading-[1.15] tracking-[-0.01em]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
                Always proposed,{" "}
                <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-violet-2">never assumed.</span>
              </h3>
              <pre className="mt-5 overflow-x-auto rounded-lg bg-bg-4/60 px-3 py-2.5 font-mono text-[10.5px] leading-tight text-ink-muted">
{`$ kubectl rollout undo \\
    deploy/payments-api \\
    -n payments
# blast: 4 pods
# dry-run: pass`}
              </pre>
              <p className="mt-4 text-[12.5px] leading-relaxed text-ink-muted">
                Every fix ships with blast radius, dry-run result, and a one-tap approve. Sign-off is HMAC-signed.
              </p>
            </div>
          </article>

          {/* Topology */}
          <article className="group relative overflow-hidden rounded-3xl glass p-6 md:col-span-3 md:row-span-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia/40 bg-fuchsia/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-fuchsia">
              Topology
            </span>
            <h3 className="mt-5 text-[24px] leading-[1.15] tracking-[-0.01em]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
              Service graph,{" "}
              <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-fuchsia">live as it heals.</span>
            </h3>
            <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">Failing pods pulse rose. Healing flicker amber. When everything's emerald, sleep.</p>
            <div className="absolute bottom-4 left-4 right-4 h-32 rounded-xl bg-gradient-to-br from-fuchsia/10 to-cyan/5 ring-1 ring-rule">
              <svg viewBox="0 0 100 30" preserveAspectRatio="xMidYMid meet" className="h-full w-full">
                <line x1="10" y1="15" x2="40" y2="15" stroke="rgba(255,255,255,0.18)" strokeWidth="0.4" strokeDasharray="1 1" />
                <line x1="40" y1="15" x2="70" y2="15" stroke="rgba(217,70,239,0.45)" strokeWidth="0.6" strokeDasharray="1 1" className="flow-dash" />
                <line x1="70" y1="15" x2="90" y2="15" stroke="rgba(34,211,238,0.45)" strokeWidth="0.6" strokeDasharray="1 1" className="flow-dash" />
                <circle cx="10" cy="15" r="2.6" fill="#10b981" />
                <circle cx="40" cy="15" r="2.6" fill="#10b981" />
                <circle cx="70" cy="15" r="2.8" fill="#f59e0b" />
                <circle cx="90" cy="15" r="2.8" fill="#f43f5e" />
              </svg>
            </div>
          </article>

          {/* Zero trust */}
          <article className="group relative overflow-hidden rounded-3xl glass p-6 md:col-span-3 md:row-span-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald/40 bg-emerald/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-2">
              Zero trust
            </span>
            <h3 className="mt-5 text-[24px] leading-[1.15] tracking-[-0.01em]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
              No inbound ports.{" "}
              <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-emerald-2">Ever.</span>
            </h3>
            <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">
              Agent pushes snapshots out, polls for HMAC-signed commands. Cluster firewall stays as it was.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-2 text-[10.5px]">
              {[["SOC 2", "Type II"], ["ISO", "27001 + 27701"], ["BYOK", "AWS · GCP · Azure"]].map(([k, v]) => (
                <div key={k} className="rounded-md border border-rule bg-bg-3 px-2.5 py-1.5">
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-dim">{k}</div>
                  <div className="font-mono text-[10.5px] text-emerald-2">{v}</div>
                </div>
              ))}
            </div>
          </article>

          {/* Audit ledger — narrow */}
          <article className="group relative overflow-hidden rounded-3xl glass p-6 md:col-span-2 md:row-span-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber/40 bg-amber/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-amber">
              Audit
            </span>
            <h3 className="mt-5 text-[22px] leading-[1.15] tracking-[-0.01em]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
              Tamper-evident{" "}
              <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-amber">ledger.</span>
            </h3>
            <p className="mt-3 text-[12.5px] leading-relaxed text-ink-muted">Every action chained, replayable, exportable. Auditors prefer the export.</p>
            <div className="mt-4 rounded-lg border border-rule bg-bg-3 p-2.5 font-mono text-[10.5px] text-ink-muted">
              <div>03:14:51 · sealed</div>
              <div>03:14:46 · executed</div>
              <div className="text-ink-dim">03:14:13 · proposed</div>
              <div className="text-ink-dim">03:14:09 · reasoned</div>
            </div>
          </article>

          {/* Self-host */}
          <article className="group relative overflow-hidden rounded-3xl glass p-6 md:col-span-2 md:row-span-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-rose/40 bg-rose/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-rose">
              Self-host
            </span>
            <h3 className="mt-5 text-[22px] leading-[1.15] tracking-[-0.01em]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
              Helm in 8{" "}
              <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-rose">minutes.</span>
            </h3>
            <pre className="mt-4 overflow-x-auto rounded-lg bg-bg-4/60 px-3 py-2.5 font-mono text-[10.5px] leading-tight text-ink-muted">
{`$ helm install kubegraf-agent \\
    kubegraf/agent \\
    -n kubegraf`}
            </pre>
            <p className="mt-3 text-[12px] leading-relaxed text-ink-muted">VPC, on-prem, air-gapped — same surface across them all.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

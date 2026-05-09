export default function LiveProductCut() {
  return (
    <section id="demo" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-2">// in production</span>
          <h2 className="mt-3 text-[36px] leading-[1.04] tracking-[-0.025em] sm:text-[56px]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
            One Tuesday at{" "}
            <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-aurora">03:14 AM.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-ink-muted">
            A real CrashLoopBackOff incident. KubeGraf detects, correlates, drafts a SafeFix, gets approval, and resolves — in 49 seconds.
          </p>
        </div>

        <div className="grid gap-3 lg:grid-cols-[1.4fr_minmax(0,1fr)]">
          {/* Feed pane */}
          <div className="overflow-hidden rounded-2xl border border-rule-strong bg-bg-2">
            <div className="flex items-center justify-between border-b border-rule px-5 py-3">
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
                <span className="h-2 w-2 rounded-full bg-rose" />
                <span className="h-2 w-2 rounded-full bg-amber" />
                <span className="h-2 w-2 rounded-full bg-emerald" />
                <span className="ml-2">incident · W-PRD-4812</span>
              </div>
              <span className="rounded-md bg-emerald/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-2">RESOLVED · 49s</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed">
              <Line t="03:14:02" lvl="alert">payments-api · CrashLoopBackOff · 4/6 pods</Line>
              <Line t="03:14:04" lvl="info">snapshots arrived · 184 signals correlated</Line>
              <Line t="03:14:09" lvl="ai">root cause · liveness path /healthz returns 404 since deploy 8412 · 96% confidence</Line>
              <Line t="03:14:11" lvl="ai">evidence · log :: GET /healthz → 404 · since 03:08:42</Line>
              <Line t="03:14:13" lvl="fix">SafeFix · revert deploy 8412 · blast 4 pods · dry-run pass</Line>
              <Line t="03:14:14" lvl="human">approval requested · @maya · slack</Line>
              <Line t="03:14:46" lvl="human">approved · MFA verified</Line>
              <Line t="03:14:46" lvl="exec">$ kubectl rollout undo deploy/payments-api -n payments</Line>
              <Line t="03:14:51" lvl="ok">resolved · 6/6 pods ready · SLO restored · MTTR 49s · ledger 8412</Line>
            </pre>
          </div>

          {/* Detail card */}
          <div className="space-y-3">
            <div className="rounded-2xl border border-rule-strong glass p-5">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">Decision summary</div>
              <h3 className="mt-2 text-[20px]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 600" }}>
                Rollback deploy 8412
              </h3>
              <ul className="mt-4 space-y-2.5 text-[12.5px]">
                {[
                  ["Confidence", "96%", "text-cyan-2"],
                  ["Blast radius", "4 pods · 1 deploy", "text-violet-2"],
                  ["Dry-run", "PASS", "text-emerald-2"],
                  ["Signals cited", "10", "text-amber"],
                  ["Approver", "@maya · MFA", "text-fuchsia"],
                ].map(([k, v, c]) => (
                  <li key={k} className="flex items-baseline justify-between border-b border-rule pb-1.5 last:border-0">
                    <span className="text-ink-muted">{k}</span>
                    <span className={`font-mono ${c}`}>{v}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex gap-2">
                <button className="flex-1 rounded-lg bg-emerald px-3 py-2 font-mono text-[11px] font-bold text-bg">Approve · ⌘↵</button>
                <button className="flex-1 rounded-lg border border-rule-stronger bg-bg-3 px-3 py-2 font-mono text-[11px] text-ink-muted">Decline</button>
              </div>
            </div>

            <div className="rounded-2xl border border-rule-strong glass p-5">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">MTTR</div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-[64px] leading-none tracking-tight" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>49</span>
                <span className="text-[20px] text-ink-muted">s</span>
                <span className="ml-auto rounded-md bg-emerald/15 px-2 py-0.5 font-mono text-[10.5px] font-bold text-emerald-2">−84%</span>
              </div>
              <div className="mt-2 text-[11.5px] text-ink-muted">vs. baseline 5m 12s</div>
              <div className="mt-4 grid grid-cols-3 gap-1.5 text-[10px]">
                {[["Detect", "2s"], ["Reason", "5s"], ["Apply", "5s"]].map(([k, v]) => (
                  <div key={k} className="rounded-md bg-bg-4 px-2 py-1.5 text-center font-mono">
                    <div className="text-ink-dim">{k}</div>
                    <div className="text-cyan-2">{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Line({ t, lvl, children }: { t: string; lvl: string; children: React.ReactNode }) {
  const C: Record<string, string> = {
    alert: "text-rose", info: "text-cyan-2", ai: "text-violet-2", fix: "text-amber", human: "text-fuchsia", exec: "text-cyan-2", ok: "text-emerald-2",
  };
  return (
    <div className="grid grid-cols-[80px_50px_1fr] items-baseline gap-2">
      <span className="text-ink-dim">{t}</span>
      <span className={`font-bold ${C[lvl] || "text-ink"}`}>[{lvl}]</span>
      <span className="text-ink-muted">{children}</span>
    </div>
  );
}

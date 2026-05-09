interface Pillar { tag: string; title: string; lines: string[]; tone: string }

const PILLARS: Pillar[] = [
  {
    tag: "ZERO TRUST",
    title: "Agent never accepts inbound.",
    lines: [
      "Pushes snapshots out · pulls signed commands in",
      "No tunnels, no port-forwards, no exposed APIs",
      "Cluster firewall stays as it was",
    ],
    tone: "cyan",
  },
  {
    tag: "HMAC SIGNED",
    title: "Every command, signed.",
    lines: [
      "HMAC-SHA256 on every command",
      "Agent verifies before any kubectl runs",
      "Rotated tokens; per-agent secrets",
    ],
    tone: "violet",
  },
  {
    tag: "AUDIT-READY",
    title: "Every action, logged.",
    lines: [
      "Tamper-evident ledger (append-only)",
      "Replay any incident from trace_id",
      "Export ndjson · PDF · webhook",
    ],
    tone: "amber",
  },
  {
    tag: "SOC 2 + ISO",
    title: "Procurement-friendly.",
    lines: [
      "SOC 2 Type II · ISO 27001 · ISO 27701",
      "Region-locked storage · EU/US/SG",
      "BYOK with KMS · DPA in a day",
    ],
    tone: "emerald",
  },
];

const TONE: Record<string, { ink: string; bg: string; border: string }> = {
  cyan:    { ink: "text-cyan-2", bg: "bg-cyan/5", border: "border-cyan/30" },
  violet:  { ink: "text-violet-2", bg: "bg-violet/5", border: "border-violet/30" },
  amber:   { ink: "text-amber-2", bg: "bg-amber/5", border: "border-amber/30" },
  emerald: { ink: "text-emerald-2", bg: "bg-emerald/5", border: "border-emerald/30" },
};

export default function TrustZone() {
  return (
    <section id="trust" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="mb-12 grid gap-4 md:grid-cols-[1.4fr_minmax(0,1fr)] md:items-end md:gap-12">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-2">// trust boundary</span>
            <h2 className="mt-3 text-[34px] font-extrabold leading-[1.04] tracking-[-0.025em] sm:text-[52px]">
              Built like the platforms{" "}
              <span className="bg-gradient-to-r from-cyan-2 via-emerald-2 to-violet-2 bg-clip-text text-transparent">your auditors already trust.</span>
            </h2>
          </div>
          <p className="text-[14.5px] leading-relaxed text-ink-muted">
            The agent runs in your cluster and never accepts inbound. Every command is HMAC-SHA256 signed, every action audit-logged, every rollout SLO-watched. Boring on purpose.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => {
            const t = TONE[p.tone];
            return (
              <article key={p.tag} className={`rounded-xl border ${t.border} ${t.bg} p-6`}>
                <span className={`font-mono text-[10.5px] font-bold uppercase tracking-[0.22em] ${t.ink}`}>{p.tag}</span>
                <h3 className="mt-3 text-[20px] font-bold tracking-tight">{p.title}</h3>
                <ul className="mt-4 space-y-2 text-[12.5px] text-ink-muted">
                  {p.lines.map((l) => (
                    <li key={l} className="flex items-start gap-2">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className={`mt-1 flex-none ${t.ink}`}>
                        <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {l}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* boundary diagram */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-rule-strong bg-bg-2 p-6">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-rose-2">// trust boundary · zero inbound · hmac-sha256</div>
          <div className="mt-5 grid items-center gap-6 sm:grid-cols-[1fr_auto_1fr]">
            <Pane label="CLOUD CONTROL PLANE" sub="kubegraf · serverless" lines={["reasoner · proposer", "policy · approval", "signer (HMAC)"]} accent="text-violet-2" />
            <div className="flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-rose-2">
              <span className="rounded-full border border-rose/40 bg-rose/10 px-2.5 py-0.5 font-mono">↪ snapshots</span>
              <span className="font-mono text-[10.5px] text-ink-dim">┄┄┄┄┄┄┄┄</span>
              <span className="rounded-full border border-rose/40 bg-rose/10 px-2.5 py-0.5 font-mono">signed cmds ↩</span>
            </div>
            <Pane label="CUSTOMER CLUSTER" sub="kubegraf-agent · in-cluster" lines={["snapshot pusher", "command poller (verify)", "scoped kubectl"]} accent="text-cyan-2" rightAlign />
          </div>
        </div>
      </div>
    </section>
  );
}

function Pane({ label, sub, lines, accent, rightAlign = false }: { label: string; sub: string; lines: string[]; accent: string; rightAlign?: boolean }) {
  return (
    <div className={`rounded-xl border border-rule bg-bg-3 p-5 ${rightAlign ? "text-right" : ""}`}>
      <div className={`font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] ${accent}`}>{label}</div>
      <div className="mt-1 text-[14px] font-semibold">{sub}</div>
      <ul className={`mt-4 space-y-1.5 font-mono text-[11.5px] text-ink-muted ${rightAlign ? "" : ""}`}>
        {lines.map((l) => (<li key={l}>· {l}</li>))}
      </ul>
    </div>
  );
}

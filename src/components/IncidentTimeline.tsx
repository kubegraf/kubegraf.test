interface Step { t: string; phase: string; title: string; sub: string; tone: string; ms: number }

const STEPS: Step[] = [
  { t: "00:00", phase: "DETECT", title: "Pod CrashLoop · payments-api", sub: "4/6 pods unhealthy · liveness probe failing · ns/payments", tone: "rose", ms: 2000 },
  { t: "00:02", phase: "INGEST", title: "Snapshots arrive", sub: "pods · events · deploys · service topology · 184 signals", tone: "cyan", ms: 2000 },
  { t: "00:04", phase: "REASON", title: "AI correlator finds root cause", sub: "deploy 8412 · liveness path /healthz changed to 404 · 96% confidence", tone: "violet", ms: 5000 },
  { t: "00:09", phase: "PROPOSE", title: "SafeFix™ drafted", sub: "rollback deploy/payments-api · blast: 4 pods · dry-run pass", tone: "amber", ms: 4000 },
  { t: "00:13", phase: "APPROVE", title: "Human or OPA gate", sub: "@maya MFA · approves in 33s · audit signed", tone: "amber", ms: 33000 },
  { t: "00:46", phase: "SIGN", title: "Command HMAC-signed", sub: "queued · waits for agent poll · zero inbound port", tone: "violet", ms: 800 },
  { t: "00:46", phase: "EXECUTE", title: "Agent applies fix", sub: "kubectl rollout undo · scoped service account · audit captured", tone: "cyan", ms: 3000 },
  { t: "00:49", phase: "ATTEST", title: "SLO restored · receipt issued", sub: "6/6 pods ready · payments-api up · MTTR 49s · ledger entry 8412", tone: "emerald", ms: 100 },
];

const TONE: Record<string, { ink: string; bg: string; border: string }> = {
  rose:    { ink: "text-rose-2", bg: "bg-rose/10", border: "border-rose/40" },
  cyan:    { ink: "text-cyan-2", bg: "bg-cyan/10", border: "border-cyan/40" },
  violet:  { ink: "text-violet-2", bg: "bg-violet/10", border: "border-violet/40" },
  amber:   { ink: "text-amber-2", bg: "bg-amber/10", border: "border-amber/40" },
  emerald: { ink: "text-emerald-2", bg: "bg-emerald/10", border: "border-emerald/40" },
};

export default function IncidentTimeline() {
  const totalMs = STEPS.reduce((a, b) => a + b.ms, 0);
  let cumulative = 0;

  return (
    <section id="timeline" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="mb-12 max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-2">// 49-second playback</span>
          <h2 className="mt-3 text-[34px] font-extrabold leading-[1.04] tracking-[-0.025em] sm:text-[52px]">
            From CrashLoop to{" "}
            <span className="bg-gradient-to-r from-rose via-amber to-emerald-2 bg-clip-text text-transparent">resolved</span>{" "}
            in 49 seconds.
          </h2>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-ink-muted">
            One Tuesday at 03:14 AM. A real incident, played back. Every stage cryptographically signed, every action recorded — every second accountable.
          </p>
        </div>

        {/* horizontal timeline */}
        <div className="rounded-2xl border border-rule-strong bg-bg-2 p-5 shadow-[0_30px_80px_-30px_rgba(34,211,238,0.30)]">
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
            <span>incident · W-PRD-4812 · 03:14 AM UTC</span>
            <span className="text-emerald-2">total · 49.0s · ledger 8412</span>
          </div>

          {/* Bar at top */}
          <div className="relative h-2 rounded-full bg-bg-4 overflow-hidden">
            {STEPS.map((s, i) => {
              const left = (cumulative / totalMs) * 100;
              cumulative += s.ms;
              const width = (s.ms / totalMs) * 100;
              const t = TONE[s.tone];
              return (
                <span
                  key={i}
                  className={`absolute inset-y-0 ${t.bg.replace("/10", "/60")}`}
                  style={{ left: `${left}%`, width: `${width}%` }}
                />
              );
            })}
          </div>

          {/* Steps grid */}
          <ol className="mt-6 grid gap-3 lg:grid-cols-4 lg:gap-2">
            {STEPS.map((s, i) => {
              const t = TONE[s.tone];
              return (
                <li
                  key={i}
                  className={`mttr-tick rounded-md border ${t.border} ${t.bg} p-4`}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="flex items-baseline justify-between">
                    <span className={`font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${t.ink}`}>{s.phase}</span>
                    <span className="font-mono text-[10px] text-ink-muted">{s.t}</span>
                  </div>
                  <h3 className="mt-2 text-[14px] font-semibold leading-tight tracking-tight">{s.title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-ink-muted">{s.sub}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

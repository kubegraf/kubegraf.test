interface Pod { id: string; x: number; y: number; status: "ok" | "fail" | "healing" }

const PODS: Pod[] = [
  { id: "fe-1", x: 18, y: 22, status: "ok" },
  { id: "fe-2", x: 24, y: 36, status: "ok" },
  { id: "fe-3", x: 14, y: 50, status: "ok" },
  { id: "api-1", x: 42, y: 22, status: "fail" },
  { id: "api-2", x: 50, y: 32, status: "fail" },
  { id: "api-3", x: 44, y: 46, status: "healing" },
  { id: "api-4", x: 54, y: 54, status: "ok" },
  { id: "db-1", x: 76, y: 30, status: "ok" },
  { id: "db-2", x: 82, y: 50, status: "ok" },
  { id: "cache-1", x: 70, y: 70, status: "ok" },
  { id: "queue-1", x: 38, y: 72, status: "ok" },
];

const EDGES: [string, string][] = [
  ["fe-1", "api-1"], ["fe-2", "api-2"], ["fe-3", "api-3"], ["fe-3", "api-4"],
  ["api-1", "db-1"], ["api-2", "db-1"], ["api-3", "db-2"], ["api-4", "db-2"],
  ["api-1", "cache-1"], ["api-2", "cache-1"], ["api-3", "queue-1"],
];

const STATUS_FILL: Record<Pod["status"], string> = {
  ok: "#10b981",
  fail: "#f43f5e",
  healing: "#f59e0b",
};

export default function TopologyHealing() {
  return (
    <section id="topology" className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_minmax(0,1.3fr)] lg:items-center">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet-2">// topology · live</span>
          <h2 className="mt-3 text-[34px] font-extrabold leading-[1.04] tracking-[-0.025em] sm:text-[52px]">
            Watch the cluster{" "}
            <span className="bg-gradient-to-r from-rose to-emerald-2 bg-clip-text text-transparent">heal itself.</span>
          </h2>
          <p className="mt-5 max-w-prose text-[15.5px] leading-relaxed text-ink-muted">
            The graph isn't a chart — it's the state of your cluster. Failing pods pulse red. Healing pods flicker amber. When everything's emerald, sleep.
          </p>

          <ul className="mt-8 space-y-3">
            {[
              ["Service-aware reasoning", "We map dependencies before we touch anything. No cascading restarts, ever."],
              ["Node + zone aware", "Restarts respect PDBs. Replicas balance across zones. No double-billed pods."],
              ["SLO-watched recovery", "Latency, error rate, saturation tracked through the fix. Auto-rollback if SLO regresses."],
            ].map(([t, b]) => (
              <li key={t} className="flex gap-3 rounded-xl border border-rule bg-bg-2 p-4">
                <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-md bg-violet/15 text-violet-2 font-mono">●</span>
                <div>
                  <div className="text-[14px] font-semibold">{t}</div>
                  <div className="text-[12.5px] text-ink-muted">{b}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="rounded-2xl border border-rule-strong bg-bg-2 p-3 shadow-[0_30px_80px_-30px_rgba(167,139,250,0.30)]">
            <div className="flex items-center justify-between border-b border-rule px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
              <span>service topology · ns/payments</span>
              <span className="rounded-sm bg-amber/15 px-2 py-0.5 font-bold text-amber-2">HEALING</span>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-bg-4">
              {/* scan beam */}
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-2 to-transparent opacity-50 scan-vert" />

              <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full">
                <defs>
                  <pattern id="dot" width="6" height="6" patternUnits="userSpaceOnUse">
                    <circle cx="0.6" cy="0.6" r="0.4" fill="rgba(180,220,255,0.04)" />
                  </pattern>
                </defs>
                <rect width="100" height="80" fill="url(#dot)" />

                {/* edges */}
                {EDGES.map(([a, b], i) => {
                  const na = PODS.find((p) => p.id === a)!;
                  const nb = PODS.find((p) => p.id === b)!;
                  const failing = na.status === "fail" || nb.status === "fail";
                  const healing = na.status === "healing" || nb.status === "healing";
                  return (
                    <line
                      key={i}
                      x1={na.x}
                      y1={na.y}
                      x2={nb.x}
                      y2={nb.y}
                      stroke={failing ? "rgba(244,63,94,0.45)" : healing ? "rgba(245,158,11,0.45)" : "rgba(180,220,255,0.18)"}
                      strokeWidth={failing || healing ? "0.32" : "0.22"}
                      strokeDasharray={failing || healing ? "1.2 1.2" : "0"}
                      className={failing || healing ? "signal-flow" : ""}
                    />
                  );
                })}

                {/* pods */}
                {PODS.map((p, i) => (
                  <g key={p.id}>
                    {p.status !== "ok" && (
                      <circle cx={p.x} cy={p.y} r="3.4" fill={STATUS_FILL[p.status]} opacity="0.45" className="pulse-ring" style={{ animationDelay: `${i * 100}ms` }} />
                    )}
                    <circle cx={p.x} cy={p.y} r="1.6" fill={STATUS_FILL[p.status]} className={p.status !== "ok" ? "pod-flash" : ""} />
                    <text x={p.x + 2.6} y={p.y + 0.6} fill="rgba(230,235,248,0.7)" fontSize="2" fontFamily="JetBrains Mono, monospace">{p.id}</text>
                  </g>
                ))}
              </svg>

              {/* legend */}
              <div className="absolute bottom-2 right-2 flex gap-3 rounded-md border border-rule bg-bg-3/85 px-3 py-1.5 font-mono text-[10px]">
                <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald" /> ok</span>
                <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-rose" /> fail</span>
                <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-amber" /> healing</span>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-[11px] font-mono">
              {[
                ["pods · live", "11"],
                ["unhealthy", "2"],
                ["recovering", "1"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-md bg-bg-3 px-3 py-2">
                  <div className="text-[9.5px] uppercase tracking-[0.18em] text-ink-dim">{k}</div>
                  <div className="mt-1 text-[15px] text-ink">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

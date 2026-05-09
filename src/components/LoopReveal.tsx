interface Stage { id: number; name: string; sub: string; lane: "cloud" | "cluster"; tone: string }

const STAGES: Stage[] = [
  { id: 1, name: "Observe", sub: "snapshot · 30s", lane: "cluster", tone: "cyan" },
  { id: 2, name: "Reason", sub: "RCA · correlate", lane: "cloud", tone: "violet" },
  { id: 3, name: "Propose", sub: "SafeFix™", lane: "cloud", tone: "violet" },
  { id: 4, name: "Approve", sub: "human · OPA", lane: "cloud", tone: "fuchsia" },
  { id: 5, name: "Sign", sub: "HMAC-SHA256", lane: "cloud", tone: "fuchsia" },
  { id: 6, name: "Poll", sub: "verify signature", lane: "cluster", tone: "amber" },
  { id: 7, name: "Execute", sub: "scoped kubectl", lane: "cluster", tone: "amber" },
  { id: 8, name: "Attest", sub: "signed receipt", lane: "cluster", tone: "emerald" },
];

const TONE: Record<string, string> = {
  cyan: "#22d3ee",
  violet: "#8b5cf6",
  fuchsia: "#d946ef",
  amber: "#f59e0b",
  emerald: "#10b981",
};

export default function LoopReveal() {
  return (
    <section id="loop" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-2">// the loop</span>
          <h2 className="mt-4 text-[40px] leading-[1.0] tracking-[-0.03em] sm:text-[64px] lg:text-[80px]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
            Eight stages.{" "}
            <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-aurora">One signed loop.</span>
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink-muted">
            Every action KubeGraf takes flows through this loop. Proposed in the cloud, approved by a human, cryptographically signed, polled by your agent, executed inside your cluster — then attested back.
          </p>
        </div>

        {/* Loop diagram */}
        <div className="relative overflow-hidden rounded-3xl border border-rule-strong glass p-6 sm:p-10">
          <div className="absolute inset-0 grid-overlay opacity-50" />

          {/* Lane labels */}
          <div className="relative mb-4 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-dim">
            <span><span className="text-violet-2">●</span> cloud control plane</span>
            <span className="rounded-full border border-rose/40 bg-rose/10 px-2.5 py-0.5 text-rose">trust boundary · zero inbound</span>
            <span><span className="text-cyan-2">●</span> customer cluster</span>
          </div>

          <div className="relative aspect-[16/7]">
            <svg viewBox="0 0 1200 360" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full">
              <defs>
                <linearGradient id="edge-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" />
                  <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>

              {/* Boundary line */}
              <line x1="0" y1="180" x2="1200" y2="180" stroke="rgba(244,63,94,0.40)" strokeWidth="1" strokeDasharray="3 5" />

              {/* Connections (orthogonal L-paths between stages) */}
              {STAGES.map((s, i) => {
                if (i === STAGES.length - 1) return null;
                const next = STAGES[i + 1];
                const x1 = 90 + i * 145 + 60;
                const x2 = 90 + (i + 1) * 145 - 60;
                const y1 = s.lane === "cloud" ? 95 : 265;
                const y2 = next.lane === "cloud" ? 95 : 265;
                if (y1 === y2) {
                  return (
                    <path
                      key={i}
                      d={`M ${x1} ${y1} L ${x2} ${y2}`}
                      stroke="url(#edge-grad)"
                      strokeWidth="1.6"
                      strokeDasharray="6 6"
                      fill="none"
                      className="flow-dash"
                    />
                  );
                }
                const stub = x1 + 24;
                return (
                  <path
                    key={i}
                    d={`M ${x1} ${y1} L ${stub} ${y1} L ${stub} ${y2} L ${x2} ${y2}`}
                    stroke="url(#edge-grad)"
                    strokeWidth="1.6"
                    strokeDasharray="6 6"
                    fill="none"
                    className="flow-dash"
                  />
                );
              })}

              {/* Feedback arch from 8 → 2 */}
              <path
                d="M 1090 265 C 1180 240, 1180 60, 1080 30 L 220 30 C 100 30, 110 60, 215 95"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1"
                strokeDasharray="3 5"
                fill="none"
              />
              <text x="600" y="20" textAnchor="middle" fill="rgba(255,255,255,0.40)" fontFamily="Geist Mono, monospace" fontSize="10" letterSpacing="2">
                feedback loop · ledger → reasoner
              </text>

              {/* Stages */}
              {STAGES.map((s, i) => {
                const cx = 90 + i * 145;
                const cy = s.lane === "cloud" ? 95 : 265;
                const tone = TONE[s.tone];
                return (
                  <g key={s.id} className="node-pulse" style={{ animationDelay: `${i * 250}ms` }}>
                    {/* Halo */}
                    <circle cx={cx} cy={cy} r="48" fill={tone} opacity="0.10" filter="url(#glow)" />
                    {/* Card */}
                    <rect x={cx - 60} y={cy - 38} width="120" height="76" rx="14" fill="rgba(15,15,15,0.85)" stroke={tone} strokeWidth="1.4" strokeOpacity="0.6" />
                    {/* Number badge */}
                    <circle cx={cx - 44} cy={cy - 24} r="10" fill={tone} />
                    <text x={cx - 44} y={cy - 20} textAnchor="middle" fill="#000" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="800">{s.id}</text>
                    {/* Stage name */}
                    <text x={cx} y={cy - 4} textAnchor="middle" fill="#f5f6f8" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="600">{s.name}</text>
                    {/* Sub */}
                    <text x={cx} y={cy + 14} textAnchor="middle" fill="rgba(212,214,220,0.6)" fontFamily="Geist Mono, monospace" fontSize="9.5">{s.sub}</text>
                  </g>
                );
              })}

              {/* Travelling packet on first edge */}
              <circle r="4" fill="#fff" opacity="0.95">
                <animateMotion dur="3s" repeatCount="indefinite" path="M 150 265 L 174 265 L 174 95 L 215 95 L 320 95 L 465 95 L 610 95 L 755 95 L 779 95 L 779 265 L 820 265 L 965 265 L 1110 265" />
              </circle>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

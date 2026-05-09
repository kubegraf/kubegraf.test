import { useEffect, useState } from "react";

const FEED = [
  { ts: "03:14:02", lvl: "alert", msg: "payments-api · CrashLoopBackOff · 4/6 pods · ns/payments" },
  { ts: "03:14:04", lvl: "info",  msg: "kubegraf · ingest · pods, events, deploys collected" },
  { ts: "03:14:06", lvl: "info",  msg: "kubegraf · reasoner · 184 signals correlated · 4 candidates" },
  { ts: "03:14:09", lvl: "ai",    msg: "candidate root cause · liveness probe path 404s after deploy 8412" },
  { ts: "03:14:11", lvl: "ai",    msg: "evidence · log line :: GET /healthz → 404 · since 03:08:42" },
  { ts: "03:14:13", lvl: "fix",   msg: "SafeFix™ · revert deploy 8412 · blast radius 4 pods · dry-run pass" },
  { ts: "03:14:14", lvl: "human", msg: "approval requested · @maya · slack #incidents" },
  { ts: "03:14:46", lvl: "human", msg: "@maya approved · MFA verified" },
  { ts: "03:14:46", lvl: "exec",  msg: "kubectl rollout undo deploy/payments-api · n=payments" },
  { ts: "03:14:51", lvl: "ok",    msg: "rollout complete · 6/6 pods ready · slo restored · MTTR 49s" },
];

const LVL_COLOR: Record<string, string> = {
  alert: "text-rose",
  info: "text-cyan",
  ai: "text-violet",
  fix: "text-amber",
  human: "text-amber-2",
  exec: "text-cyan-2",
  ok: "text-emerald",
};

export default function IncidentRoom() {
  const [n, setN] = useState(1);
  useEffect(() => {
    const id = window.setInterval(() => setN((x) => Math.min(x + 1, FEED.length)), 480);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="room" className="relative isolate overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 fine-grid">
        <div className="drift absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-cyan/15 blur-[140px]" />
        <div className="drift absolute -bottom-32 right-1/4 h-[460px] w-[460px] rounded-full bg-violet/15 blur-[140px]" style={{ animationDelay: "-5s" }} />
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_minmax(0,1.3fr)] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-rose/40 bg-rose/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-rose-2">
            <span className="h-1.5 w-1.5 rounded-full bg-rose blip" />
            Tuesday · 03:14 AM · payments-api · CrashLoopBackOff
          </span>
          <h1 className="mt-7 text-[44px] font-extrabold leading-[0.96] tracking-[-0.025em] text-balance sm:text-[64px] lg:text-[78px]">
            The incident room is{" "}
            <span className="bg-gradient-to-r from-cyan-2 via-violet to-emerald-2 bg-clip-text text-transparent">
              empty by Friday.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-[16.5px] leading-relaxed text-ink-muted">
            KubeGraf is the autonomous AI SRE for Kubernetes. It detects, correlates, proposes a SafeFix™, gets your sign-off, and resolves — all before a second engineer wakes up.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#cta" className="inline-flex items-center gap-2 rounded-md bg-cyan px-5 py-2.5 text-[14px] font-bold text-bg shadow-[0_0_30px_rgba(34,211,238,0.40)] hover:bg-cyan-2">
              Get sandbox keys
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a href="#timeline" className="inline-flex items-center gap-2 rounded-md border border-rule-stronger bg-bg-2 px-5 py-2.5 text-[14px] font-medium hover:bg-bg-3">
              Watch the playback →
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-5 max-w-md">
            {[
              { v: "49s", k: "Median MTTR", c: "text-emerald-2" },
              { v: "94%", k: "Auto-resolved", c: "text-cyan-2" },
              { v: "0", k: "Outbound ports", c: "text-violet-2" },
            ].map((s) => (
              <div key={s.k}>
                <div className={`font-mono text-[28px] font-bold leading-none ${s.c}`}>{s.v}</div>
                <div className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">{s.k}</div>
              </div>
            ))}
          </div>
        </div>

        {/* War-room console mockup */}
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-2xl bg-cyan/10 blur-2xl" />
          <div className="grid gap-2 rounded-2xl border border-rule-strong bg-bg-2 p-2 shadow-[0_30px_80px_-30px_rgba(34,211,238,0.40)]">
            {/* Header bar */}
            <div className="flex items-center justify-between px-3 py-1.5 rounded-t-md bg-bg-3 border border-rule">
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
                <span className="h-2 w-2 rounded-full bg-rose" />
                <span className="h-2 w-2 rounded-full bg-amber" />
                <span className="h-2 w-2 rounded-full bg-emerald" />
                <span className="ml-2">incident · W-PRD-4812</span>
              </div>
              <span className="rounded-sm border border-amber/40 bg-amber/15 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-2">
                APPROVAL READY
              </span>
            </div>

            {/* 3-pane grid */}
            <div className="grid gap-2 sm:grid-cols-2">
              {/* Live feed */}
              <div className="relative overflow-hidden rounded-md border border-rule bg-bg-3 p-3 sm:row-span-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-dim">// live feed</div>
                <pre className="mt-2 space-y-1 text-[11.5px] leading-tight">
                  {FEED.slice(0, n).map((f, i) => (
                    <div key={i} className="grid grid-cols-[60px_44px_1fr] items-baseline gap-2 mttr-tick" style={{ animationDelay: `${i * 30}ms` }}>
                      <span className="text-ink-dim">{f.ts}</span>
                      <span className={`font-bold ${LVL_COLOR[f.lvl]}`}>[{f.lvl}]</span>
                      <span className="text-ink-muted">{f.msg}</span>
                    </div>
                  ))}
                  {n >= FEED.length && (<div className="mt-2 text-emerald font-bold">[ resolved · MTTR 49s ]</div>)}
                </pre>
              </div>

              {/* MTTR ticker */}
              <div className="rounded-md border border-rule bg-gradient-to-br from-cyan/10 via-bg-3 to-bg-3 p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-dim">// MTTR · live</div>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-mono text-[64px] font-extrabold leading-none text-cyan-2 counter-flip">
                    {Math.max(0, Math.floor((n / FEED.length) * 49))}
                  </span>
                  <span className="font-mono text-[16px] text-ink-muted">s</span>
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-[11px]">
                  <span className="rounded-sm bg-emerald/15 px-1.5 py-0.5 font-mono font-bold text-emerald-2">−84%</span>
                  <span className="text-ink-muted">vs. baseline 5m 12s</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-1.5 text-[10px]">
                  {[
                    ["Detect", "2s"],
                    ["Reason", "5s"],
                    ["Apply", "5s"],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-sm bg-bg-4 px-2 py-1 text-center font-mono">
                      <div className="text-ink-dim">{k}</div>
                      <div className="text-cyan-2">{v}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SafeFix card */}
              <div className="rounded-md border border-amber/40 bg-amber/10 p-4">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-amber-2">
                  <span>// SafeFix™ · proposed</span>
                  <span>HMAC · ✓</span>
                </div>
                <pre className="mt-2 overflow-x-auto rounded-sm bg-bg-4 p-2 text-[10.5px] text-ink leading-tight">
{`$ kubectl rollout undo deploy/payments-api -n payments`}
                </pre>
                <div className="mt-2.5 grid grid-cols-2 gap-2 text-[10px]">
                  <div className="rounded-sm bg-bg-4 px-2 py-1 font-mono">
                    <div className="text-ink-dim">BLAST</div>
                    <div className="text-amber-2">4 pods</div>
                  </div>
                  <div className="rounded-sm bg-bg-4 px-2 py-1 font-mono">
                    <div className="text-ink-dim">DRY-RUN</div>
                    <div className="text-emerald-2">PASS</div>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="flex-1 rounded-sm bg-emerald px-2 py-1.5 font-mono text-[10.5px] font-bold text-bg">Approve · ⌘↵</button>
                  <button className="flex-1 rounded-sm border border-rule-stronger bg-bg-3 px-2 py-1.5 font-mono text-[10.5px] text-ink-muted">Decline</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

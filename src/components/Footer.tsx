const COLS = [
  { t: "Product", l: ["The loop", "Bento", "SafeFix™", "Topology", "Audit"] },
  { t: "Operate", l: ["Self-host", "Cloud", "Air-gap", "Helm chart", "CLI"] },
  { t: "Trust", l: ["SOC 2 report", "ISO certs", "DPA", "Subprocessors"] },
  { t: "Company", l: ["About", "Customers", "Careers", "Press"] },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-rule">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.5fr_repeat(4,1fr)]">
        <div>
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-md bg-gradient-to-br from-cyan to-violet">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="3" fill="white" />
                <circle cx="12" cy="3" r="2" fill="white" />
                <circle cx="21" cy="12" r="2" fill="white" />
                <circle cx="12" cy="21" r="2" fill="white" />
                <circle cx="3" cy="12" r="2" fill="white" />
              </svg>
            </span>
            <span className="text-[16px] font-semibold tracking-tight">KubeGraf</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-dim">.test · v1</span>
          </div>
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-ink-muted">
            The autonomous SRE for Kubernetes. Detects · correlates · proposes · resolves — with the receipt to prove it.
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.t}>
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-dim">{c.t}</div>
            <ul className="mt-3 space-y-2">
              {c.l.map((x) => <li key={x}><a href="#" className="text-[13px] text-ink-muted hover:text-ink">{x}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-rule px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 font-mono text-[11px] text-ink-dim sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} KubeGraf · this is the test build</p>
          <p className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
            ALL SYSTEMS OPERATIONAL · UPTIME 99.997%
          </p>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from "react";

export default function StatusRail() {
  const [t, setT] = useState(() => clock());
  useEffect(() => {
    const id = window.setInterval(() => setT(clock()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-3">
          <a href="#room" className="flex items-center gap-2.5">
            <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-md bg-bg-3 ring-1 ring-rule-strong">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8" fill="none" stroke="#22d3ee" strokeWidth="1.4" />
                <path d="M12 4 L20 12 L12 20 L4 12 Z" fill="none" stroke="#22d3ee" strokeWidth="0.8" opacity="0.6" />
                <circle cx="12" cy="12" r="2.4" fill="#a78bfa" />
              </svg>
            </span>
            <span className="text-[14px] font-semibold tracking-tight">KubeGraf</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-dim">/ test · v1</span>
          </a>
        </div>
        <nav className="hidden items-center gap-1 text-[12.5px] lg:flex">
          {["Room", "Timeline", "SafeFix™", "Topology", "Trust", "Plans"].map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace("™", "")}`} className="rounded-md px-3 py-1.5 text-ink-muted hover:bg-bg-3 hover:text-ink">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[10.5px] text-ink-dim md:inline">{t}</span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald/40 bg-emerald/10 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald blip" />
            FLEET HEALTHY
          </span>
          <a href="#cta" className="inline-flex items-center gap-2 rounded-md bg-cyan px-3.5 py-1.5 text-[12.5px] font-bold text-bg shadow-[0_0_18px_rgba(34,211,238,0.40)] hover:bg-cyan-2">
            Sandbox keys →
          </a>
        </div>
      </div>
    </header>
  );
}

function clock() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")} UTC`;
}

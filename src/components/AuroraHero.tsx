export default function AuroraHero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      {/* Aurora mesh */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="aurora-1 absolute -top-32 left-[5%] h-[680px] w-[680px] rounded-full" style={{ background: "radial-gradient(circle, rgba(34,211,238,0.45) 0%, rgba(34,211,238,0) 60%)", filter: "blur(80px)" }} />
        <div className="aurora-2 absolute -top-20 right-[5%] h-[620px] w-[620px] rounded-full" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(139,92,246,0) 60%)", filter: "blur(80px)" }} />
        <div className="aurora-3 absolute top-1/3 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(circle, rgba(217,70,239,0.32) 0%, rgba(217,70,239,0) 60%)", filter: "blur(100px)" }} />
        <div className="absolute inset-0 grid-overlay" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <a href="#" className="fade-up inline-flex items-center gap-2 rounded-full border border-rule-stronger bg-bg-2/60 px-3.5 py-1.5 text-[12px] backdrop-blur-md transition-colors hover:border-cyan/40">
            <span className="rounded-sm bg-cyan/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-2">v1.0</span>
            <span className="text-ink-muted">Now in design/v1 · ship the fix, not the fire-drill</span>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>

          <h1 className="fade-up mt-8 text-[48px] leading-[0.92] tracking-[-0.04em] text-balance sm:text-[80px] lg:text-[120px]" style={{ animationDelay: "120ms", fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
            <span className="block weight-breathe">The autonomous</span>
            <span className="block">
              <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-aurora">SRE</span>{" "}
              <span className="text-ink-muted">for</span>
            </span>
            <span className="block">Kubernetes.</span>
          </h1>

          <p className="fade-up mx-auto mt-8 max-w-2xl text-[17px] leading-relaxed text-ink-muted sm:text-[19px]" style={{ animationDelay: "240ms" }}>
            KubeGraf detects, correlates, proposes, and resolves Kubernetes incidents — with HMAC-signed SafeFix proposals you sign off in one tap. Self-host. Zero inbound. SOC&nbsp;2.
          </p>

          <div className="fade-up mt-10 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "360ms" }}>
            <a href="#cta" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[14.5px] font-semibold text-bg transition-transform hover:scale-[1.03]">
              Get sandbox keys
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a href="#loop" className="inline-flex items-center gap-2 rounded-full border border-rule-stronger bg-bg-2/60 px-6 py-3 text-[14.5px] font-medium text-ink backdrop-blur-md transition-colors hover:border-cyan/40">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              Watch the loop
            </a>
          </div>

          <div className="fade-up mt-14 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[12.5px] text-ink-dim" style={{ animationDelay: "480ms" }}>
            <Trust label="49s median MTTR" />
            <Trust label="0 outbound ports · agent" />
            <Trust label="HMAC-SHA256 signed" />
            <Trust label="Self-host or cloud" />
          </div>
        </div>

        {/* hero stat cards */}
        <div className="fade-up relative mt-20 grid gap-3 sm:grid-cols-3" style={{ animationDelay: "600ms" }}>
          {[
            { v: "49", suf: "s", k: "median MTTR · prod", c: "from-cyan to-violet" },
            { v: "94", suf: "%", k: "auto-resolved · last 30d", c: "from-violet to-fuchsia" },
            { v: "184K+", k: "decisions / day · across cluster fleet", c: "from-fuchsia to-amber" },
          ].map((s) => (
            <div key={s.k} className="relative overflow-hidden rounded-2xl glass p-7">
              <div className={`absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gradient-to-br ${s.c} opacity-20 blur-2xl`} />
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">{s.k}</div>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-[64px] font-bold leading-none tracking-tight count-up" style={{ fontVariationSettings: "'wght' 700" }}>{s.v}</span>
                {s.suf && <span className="text-[24px] text-ink-muted count-up">{s.suf}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trust({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
        <path d="M5 12l5 5L20 7" stroke="rgb(34,211,238)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label}
    </span>
  );
}

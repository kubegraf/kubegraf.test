export default function GetKeysCTA() {
  return (
    <section id="cta" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 fine-grid">
        <div className="drift absolute -top-32 left-1/4 h-[480px] w-[480px] rounded-full bg-cyan/15 blur-[140px]" />
        <div className="drift absolute -bottom-32 right-1/4 h-[420px] w-[420px] rounded-full bg-violet/15 blur-[140px]" style={{ animationDelay: "-4s" }} />
      </div>
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 className="text-[44px] font-extrabold leading-[1.04] tracking-[-0.025em] sm:text-[64px]">
          Make Friday afternoons{" "}
          <span className="bg-gradient-to-r from-cyan-2 via-violet-2 to-emerald-2 bg-clip-text text-transparent">boring again.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-ink-muted">
          Sandbox keys + a 30-day production trial. Helm-installable in 8 minutes. Self-host or use the cloud — same surface either way.
        </p>

        <form className="mx-auto mt-9 grid max-w-md gap-3 sm:grid-cols-[1fr_auto]">
          <input type="email" required placeholder="you@company.com" className="rounded-md border border-rule-stronger bg-bg-2 px-5 py-3.5 text-[14.5px] outline-none focus:border-cyan" />
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-md bg-cyan px-6 py-3.5 text-[14.5px] font-bold text-bg shadow-[0_0_30px_rgba(34,211,238,0.35)] hover:bg-cyan-2">
            Get keys
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </form>

        <pre className="mx-auto mt-7 inline-block rounded-md border border-rule-stronger bg-bg-2 px-5 py-3 font-mono text-[12.5px] text-ink-muted">
          <span className="text-ink-dim">$</span> helm install kubegraf-agent kubegraf/agent <span className="text-cyan-2">--namespace kubegraf</span>
        </pre>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11.5px] uppercase tracking-[0.16em] text-ink-dim">
          <span>SOC 2 Type II</span><span aria-hidden="true">·</span>
          <span>Self-host or cloud</span><span aria-hidden="true">·</span>
          <span>Region-locked</span><span aria-hidden="true">·</span>
          <span>HMAC-SHA256</span>
        </div>
      </div>
    </section>
  );
}

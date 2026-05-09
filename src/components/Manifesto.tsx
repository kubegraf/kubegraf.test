export default function Manifesto() {
  return (
    <section id="cta" className="relative isolate overflow-hidden py-32 sm:py-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="aurora-1 absolute -top-32 left-1/4 h-[640px] w-[640px] rounded-full" style={{ background: "radial-gradient(circle, rgba(34,211,238,0.40), transparent 60%)", filter: "blur(80px)" }} />
        <div className="aurora-2 absolute -bottom-32 right-1/4 h-[560px] w-[560px] rounded-full" style={{ background: "radial-gradient(circle, rgba(217,70,239,0.40), transparent 60%)", filter: "blur(80px)" }} />
        <div className="absolute inset-0 grid-overlay" />
      </div>

      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <h2 className="text-[56px] leading-[0.96] tracking-[-0.035em] sm:text-[88px] lg:text-[112px]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
          Make Friday afternoons{" "}
          <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-aurora">boring again.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-[16.5px] leading-relaxed text-ink-muted">
          KubeGraf doesn't replace your engineers. It replaces the parts of their week that didn't deserve them in the first place.
        </p>

        <form className="mx-auto mt-12 grid max-w-md gap-3 sm:grid-cols-[1fr_auto]">
          <input type="email" required placeholder="you@company.com" className="rounded-full border border-rule-stronger bg-bg-2/80 px-5 py-3.5 text-[14.5px] outline-none backdrop-blur-md focus:border-cyan" />
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[14.5px] font-semibold text-bg transition-transform hover:scale-[1.03]">
            Get sandbox keys
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </form>

        <pre className="mx-auto mt-9 inline-flex items-center gap-2 rounded-full border border-rule-stronger bg-bg-2/60 px-5 py-2.5 font-mono text-[12.5px] backdrop-blur-md">
          <span className="text-ink-dim">$</span>
          <span className="text-ink">helm install kubegraf-agent kubegraf/agent</span>
          <span className="text-cyan-2">--namespace kubegraf</span>
        </pre>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim">
          <span>SOC 2 · ISO 27001</span>
          <span aria-hidden="true">·</span>
          <span>Self-host · cloud · air-gap</span>
          <span aria-hidden="true">·</span>
          <span>HMAC-SHA256 signed</span>
        </div>
      </div>
    </section>
  );
}

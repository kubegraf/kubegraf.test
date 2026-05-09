const QUOTES = [
  { q: "We replaced our 3am pager with KubeGraf in March. The team haven't been woken in 47 days. The on-call rotation is now a calendar nicety.", who: "Eva K.", role: "VP Engineering · series C SaaS", tone: "cyan" },
  { q: "The audit trail alone earned the contract. Two regulator reviews passed without a single follow-up question. The export is the receipt.", who: "Marcus T.", role: "CISO · public fintech", tone: "violet" },
  { q: "We saved 12% on infra by acting on KubeGraf's right-sizing nudges. The investment paid back in the first month.", who: "Lena J.", role: "Director of Platform · marketplace", tone: "fuchsia" },
];

const TONE_RING: Record<string, string> = {
  cyan: "from-cyan/20",
  violet: "from-violet/20",
  fuchsia: "from-fuchsia/20",
};

export default function Voices() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet-2">// voices</span>
          <h2 className="mt-3 text-[36px] leading-[1.04] tracking-[-0.025em] sm:text-[56px]" style={{ fontFamily: "var(--font-display)", fontVariationSettings: "'wght' 700" }}>
            What teams say{" "}
            <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }} className="text-ink-muted">after a quarter.</span>
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {QUOTES.map((q) => (
            <figure key={q.who} className={`group relative overflow-hidden rounded-3xl glass p-8 transition-transform hover:-translate-y-1`}>
              <div className={`absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br ${TONE_RING[q.tone]} to-transparent opacity-50 blur-2xl`} />
              <span className="text-[64px] leading-none text-ink-muted/30" style={{ fontFamily: "var(--font-serif)" }}>"</span>
              <blockquote className="mt-2 text-[16px] leading-relaxed text-ink">{q.q}</blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-rule pt-4">
                <span className={`grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br ${q.tone === "cyan" ? "from-cyan to-violet" : q.tone === "violet" ? "from-violet to-fuchsia" : "from-fuchsia to-amber"} text-[13px] font-bold text-white`}>
                  {q.who.charAt(0)}
                </span>
                <div>
                  <div className="text-[13.5px] font-medium">{q.who}</div>
                  <div className="text-[12px] text-ink-dim">{q.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const LOGOS = [
  "MERIDIAN", "LATERAL", "OBSCURA", "AXION", "NORTHWING",
  "PARALLAX", "CASCADIA", "VEGA", "AQUILA", "POLARIS",
  "BRIGHTSIDE", "LUMIN", "ATLAS", "ORBIT", "HALCYON",
];

export default function LogoMarquee() {
  return (
    <section className="relative border-y border-rule bg-bg/40 py-10">
      <p className="text-center font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-dim">
        Used in production by SRE teams from seed to series E
      </p>
      <div className="relative mt-6 overflow-hidden">
        <div className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />
        <div className="marquee flex w-max gap-14 whitespace-nowrap text-[16px] font-medium text-ink-muted">
          {[...LOGOS, ...LOGOS].map((l, i) => (
            <span key={i} className="opacity-60 transition-opacity hover:opacity-100" style={{ fontVariationSettings: "'wght' 600", letterSpacing: "0.18em" }}>
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

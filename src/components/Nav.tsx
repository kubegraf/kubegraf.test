import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-rule bg-bg/70 backdrop-blur-2xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-cyan to-violet">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3" fill="white" />
              <circle cx="12" cy="3" r="2" fill="white" />
              <circle cx="21" cy="12" r="2" fill="white" />
              <circle cx="12" cy="21" r="2" fill="white" />
              <circle cx="3" cy="12" r="2" fill="white" />
            </svg>
          </span>
          <span className="text-[15px] font-semibold tracking-tight">KubeGraf</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-dim">.test</span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex">
          {["Loop", "Features", "Demo", "Numbers", "Pricing"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="rounded-full px-3 py-1.5 text-[13px] text-ink-muted transition-colors hover:bg-bg-3 hover:text-ink">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#" className="hidden text-[13px] text-ink-muted hover:text-ink md:inline">Docs</a>
          <a href="#cta" className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-[13px] font-semibold text-bg transition-transform hover:scale-[1.02]">
            Get keys
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>
      </div>
    </header>
  );
}

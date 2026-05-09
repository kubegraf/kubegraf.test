interface Card { kicker: string; title: string; body: string; cmd: string; tag: string; tone: string }

const CARDS: Card[] = [
  {
    kicker: "01 · ROLLBACK",
    title: "Bad deploy?",
    body: "Revert to the last green revision. Traffic shifts back. Rollouts watched until SLO holds.",
    cmd: "kubectl rollout undo deploy/<svc> -n <ns>",
    tag: "BLAST: 1 deploy",
    tone: "cyan",
  },
  {
    kicker: "02 · RESCALE",
    title: "Hot-spot?",
    body: "Add replicas, balance pods, or move them across nodes. HPA-aware, PDB-friendly, zero double-billed pods.",
    cmd: "kubectl scale deploy/<svc> --replicas=<n>",
    tag: "BLAST: scoped",
    tone: "violet",
  },
  {
    kicker: "03 · RESTART",
    title: "Stuck pod?",
    body: "Surgical restart. One pod, one node, one zone. Never a full rollout when half is enough.",
    cmd: "kubectl delete pod -l app=<svc> --field-selector=<x>",
    tag: "BLAST: 1 pod",
    tone: "amber",
  },
  {
    kicker: "04 · RESPATCH",
    title: "Config drift?",
    body: "Apply the missing config — env var, secret, configmap. Drafted as a YAML diff, applied after sign-off.",
    cmd: "kubectl apply -f <safefix.yaml> --dry-run=server",
    tag: "BLAST: 1 cm/secret",
    tone: "emerald",
  },
];

const TONE: Record<string, { ink: string; bg: string; border: string }> = {
  cyan:    { ink: "text-cyan-2", bg: "from-cyan/15 to-cyan/0", border: "border-cyan/40" },
  violet:  { ink: "text-violet-2", bg: "from-violet/15 to-violet/0", border: "border-violet/40" },
  amber:   { ink: "text-amber-2", bg: "from-amber/15 to-amber/0", border: "border-amber/40" },
  emerald: { ink: "text-emerald-2", bg: "from-emerald/15 to-emerald/0", border: "border-emerald/40" },
};

export default function SafeFixDeck() {
  return (
    <section id="safefix" className="relative border-y border-rule bg-bg-2/30 py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="mb-12 grid gap-4 md:grid-cols-[1.4fr_minmax(0,1fr)] md:items-end md:gap-12">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-2">// the SafeFix™ playbook</span>
            <h2 className="mt-3 text-[34px] font-extrabold leading-[1.04] tracking-[-0.025em] sm:text-[52px]">
              Four fixes.{" "}
              <span className="bg-gradient-to-r from-cyan-2 to-emerald-2 bg-clip-text text-transparent">All scoped, signed, observed.</span>
            </h2>
          </div>
          <p className="text-[14.5px] leading-relaxed text-ink-muted">
            KubeGraf will never run a fix without your sign-off. Every action ships with a blast radius, a dry-run, an HMAC signature, and a rollback button.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c) => {
            const t = TONE[c.tone];
            return (
              <article key={c.kicker} className={`relative overflow-hidden rounded-xl border bg-gradient-to-b ${t.bg} bg-bg-3 ${t.border} p-6 transition-transform hover:-translate-y-1`}>
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] ${t.ink}`}>{c.kicker}</span>
                  <span className="font-mono text-[9.5px] text-ink-dim">{c.tag}</span>
                </div>
                <h3 className="mt-4 text-[22px] font-bold tracking-tight">{c.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">{c.body}</p>
                <pre className="mt-5 overflow-x-auto rounded-md border border-rule bg-bg-4 px-3 py-2 font-mono text-[11px] leading-tight text-ink-muted">
{c.cmd}
                </pre>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

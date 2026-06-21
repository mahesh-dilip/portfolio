import { Reveal } from "@/components/motion-primitives";
import { revgeni } from "@/content/profile";

export default function RevGeni() {
  return (
    <section
      id="revgeni"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-36"
    >
      <div className="overflow-hidden rounded-3xl border border-line bg-ink-2">
        {/* ── Header ───────────────────────────────────────────── */}
        <div className="px-6 pt-12 md:px-14 md:pt-16">
          <Reveal delay={0.05}>
            <p className="eyebrow flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-acid" />
              01 / Flagship
              <span className="text-line-strong" aria-hidden>
                ·
              </span>
              <span className="text-cream-dim normal-case tracking-normal">
                {revgeni.period}
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-7 font-mono text-sm text-cream-dim">
              <span className="text-cream">{revgeni.name}</span>{" "}
              <span className="text-muted">— {revgeni.position}</span>
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <h2 className="mt-5 max-w-[20ch] font-display text-[clamp(2.1rem,5.2vw,4.2rem)] font-light leading-[1.02] tracking-[-0.02em] text-balance">
              Took RevGeni from POC to{" "}
              <em className="italic text-acid [font-variation-settings:'WONK'_1]">
                production multi-tenant SaaS
              </em>{" "}
              in 6 months as the lead — and sole — engineer.
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-8 max-w-[58ch] text-pretty text-lg leading-relaxed text-cream-dim">
              {revgeni.oneLiner}
            </p>
          </Reveal>

          {/* What RevGeni does */}
          <Reveal delay={0.2}>
            <ul className="mt-8 grid max-w-3xl gap-x-8 gap-y-3 sm:grid-cols-3">
              {revgeni.what.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-sm leading-snug text-cream-dim"
                >
                  <span
                    className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-acid"
                    aria-hidden
                  />
                  {cap}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* ── Stats band ───────────────────────────────────────── */}
        <Reveal delay={0.08}>
          <div className="mt-12 border-y border-line bg-ink-3/60 md:mt-16">
            <dl className="grid grid-cols-2 divide-line sm:grid-cols-3 lg:grid-cols-6">
              {revgeni.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="border-line px-6 py-8 [&:not(:nth-child(2n))]:border-r sm:[&:not(:nth-child(3n))]:border-r lg:border-r lg:last:border-r-0 [&:nth-child(n+3)]:border-t sm:[&:nth-child(n+4)]:border-t lg:[&:nth-child(n+4)]:border-t-0 md:px-7 md:py-10"
                >
                  <dd
                    className={`font-display text-[clamp(2.2rem,5vw,3.4rem)] font-light leading-none tracking-tight ${
                      i === 0 ? "text-acid" : "text-cream"
                    }`}
                  >
                    {stat.value}
                  </dd>
                  <dt className="mt-3 font-mono text-[0.7rem] uppercase leading-snug tracking-[0.12em] text-muted">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {/* ── Engineering deep-dives ───────────────────────────── */}
        <div className="px-6 pb-14 pt-14 md:px-14 md:pb-16 md:pt-16">
          <Reveal delay={0.05}>
            <p className="eyebrow mb-10 flex items-center gap-3">
              <span className="inline-block h-px w-6 bg-line-strong" />
              Under the hood
            </p>
          </Reveal>

          <ol className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {revgeni.highlights.map((h, i) => (
              <Reveal key={h.title} delay={0.04 * (i % 2)}>
                <li className="group border-t border-line pt-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-acid/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-xl font-normal leading-snug tracking-tight text-cream">
                      {h.title}
                    </h3>
                  </div>
                  <p className="mt-3 pl-8 text-pretty text-[0.95rem] leading-relaxed text-cream-dim">
                    {h.body}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* ── Stack chips ──────────────────────────────────────── */}
        <div className="border-t border-line px-6 py-10 md:px-14 md:py-12">
          <Reveal delay={0.05}>
            <p className="eyebrow mb-6">Built with</p>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="flex flex-wrap gap-2.5">
              {revgeni.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line px-3 py-1 font-mono text-xs text-cream-dim transition-colors duration-300 hover:border-line-strong hover:text-cream"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { Reveal } from "@/components/motion-primitives";
import { business } from "@/content/profile";

export default function Business() {
  return (
    <section
      id="business"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      {/* Header */}
      <Reveal>
        <p className="eyebrow mb-7 flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-acid" />
          04 / Business lens
        </p>
      </Reveal>

      <Reveal delay={0.05}>
        <h2 className="max-w-[20ch] font-display text-[clamp(2rem,5vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-balance">
          I understand the business,{" "}
          <em className="italic text-acid [font-variation-settings:'WONK'_1]">
            not just the code.
          </em>
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mt-7 max-w-[58ch] text-pretty text-lg leading-relaxed text-cream-dim">
          An MBA at ESCP and consulting work on real ventures — so I scope what
          to build by the business it serves, not just the architecture
          underneath it.
        </p>
      </Reveal>

      {/* MBA credential */}
      <Reveal delay={0.12}>
        <div className="hairline mt-16 grid grid-cols-1 gap-6 border-t border-line pt-10 md:grid-cols-[1fr_auto] md:items-baseline md:gap-10">
          <div>
            <p className="eyebrow mb-3 text-muted">{business.degree}</p>
            <h3 className="font-display text-2xl font-light leading-tight tracking-[-0.01em] text-cream md:text-3xl">
              {business.school}
            </h3>
            <p className="mt-3 font-mono text-sm tracking-wide text-acid">
              {business.honors}
            </p>
          </div>
          <p className="font-mono text-sm tracking-widest text-muted md:text-right">
            {business.year}
          </p>
        </div>
      </Reveal>

      {/* Projects two-up */}
      <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
        {business.projects.map((project, i) => (
          <Reveal key={project.name} delay={0.15 + i * 0.08}>
            <article className="flex h-full flex-col bg-ink-2 p-8 md:p-10">
              <p className="eyebrow mb-5 text-muted">{project.kind}</p>
              <h3 className="font-display text-2xl font-light leading-tight tracking-[-0.01em] text-cream">
                {project.name}
              </h3>
              <p className="mt-4 flex-1 text-pretty leading-relaxed text-cream-dim">
                {project.body}
              </p>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-7 inline-flex w-fit items-center gap-2 font-mono text-sm tracking-wide text-cream transition-colors duration-300 hover:text-acid"
                >
                  {project.linkLabel ?? "View"}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

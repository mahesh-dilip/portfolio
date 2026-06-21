import { experience, earlierEducation } from "@/content/profile";
import { Reveal } from "@/components/motion-primitives";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      {/* Header */}
      <Reveal>
        <p className="eyebrow mb-7 flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-acid" />
          03 / Foundation
        </p>
        <h2 className="max-w-[18ch] font-display text-[clamp(2rem,5vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-balance">
          3.5 years of data &amp; ML platform engineering.
        </h2>
        <p className="mt-7 max-w-[56ch] text-pretty text-lg leading-relaxed text-cream-dim">
          The engineering foundation underneath the AI work. Production
          platforms, real scale, real reliability budgets — this is what makes
          the agent systems credible rather than hobbyist.
        </p>
      </Reveal>

      {/* Experience entries */}
      <div className="mt-16 md:mt-20">
        {experience.map((job, i) => (
          <Reveal key={`${job.company}-${job.role}`} delay={i * 0.05}>
            <article className="grid gap-x-10 gap-y-8 border-t border-line-strong pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
              {/* Left rail: role, company, meta */}
              <header>
                <h3 className="font-display text-2xl font-light leading-snug tracking-[-0.01em] text-cream md:text-[1.75rem]">
                  {job.role}
                  <span className="mt-1 block text-acid">{job.company}</span>
                </h3>
                <dl className="mt-5 space-y-1.5 font-mono text-xs tracking-wide text-muted">
                  <div>
                    <dt className="sr-only">Period</dt>
                    <dd>{job.period}</dd>
                  </div>
                  <div>
                    <dt className="sr-only">Location</dt>
                    <dd>{job.location}</dd>
                  </div>
                </dl>
                <p className="mt-5 max-w-[34ch] text-pretty text-sm leading-relaxed text-cream-dim">
                  {job.summary}
                </p>
              </header>

              {/* Right: highlight points with acid left rule */}
              <ul className="space-y-0 border-l border-line pl-6 md:pl-8">
                {job.points.map((point, p) => (
                  <li
                    key={p}
                    className="relative border-b border-line py-4 text-pretty leading-relaxed text-cream-dim first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <span
                      aria-hidden
                      className="absolute -left-6 top-[1.45rem] h-1.5 w-1.5 rounded-full bg-acid first:top-[0.6rem] md:-left-8"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Earlier education — understated footer note */}
      <Reveal delay={0.1}>
        <div className="mt-14 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-line pt-8 font-mono text-xs tracking-wide text-muted">
          <span className="text-cream-dim">{earlierEducation.degree}</span>
          <span aria-hidden>·</span>
          <span>{earlierEducation.school}</span>
          <span aria-hidden>·</span>
          <span>{earlierEducation.year}</span>
          <span aria-hidden>·</span>
          <span>{earlierEducation.note}</span>
        </div>
      </Reveal>
    </section>
  );
}

import { projects, profile } from "@/content/profile";
import { Reveal } from "@/components/motion-primitives";

export default function Applications() {
  return (
    <section
      id="work"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      {/* Header */}
      <Reveal>
        <p className="eyebrow mb-7 flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-acid" />
          02 / Applications
        </p>
        <h2 className="max-w-[18ch] font-display text-[clamp(2rem,5vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-balance">
          Generative AI,{" "}
          <em className="italic text-acid [font-variation-settings:'WONK'_1]">
            across use cases.
          </em>
        </h2>
        <p className="mt-7 max-w-[58ch] text-pretty text-lg leading-relaxed text-cream-dim">
          A set of builds mapping the design space of generative AI — multi-agent
          orchestration, multimodal RAG, vision, voice, and tool-calling. Each one
          ships end to end, grounding the model in real data rather than generic
          prompting.
        </p>
      </Reveal>

      {/* Grid */}
      <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 0.08}>
            <article className="group flex h-full flex-col rounded-2xl border border-line bg-ink-2 p-7 transition-colors duration-500 hover:border-acid md:p-8">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-light leading-tight tracking-[-0.01em] text-cream md:text-[1.7rem]">
                  {project.name}
                </h3>
                <span
                  aria-hidden="true"
                  className="translate-x-[-6px] font-display text-xl text-acid opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
                >
                  →
                </span>
              </div>

              <p className="mt-2.5 text-pretty text-[0.95rem] leading-snug text-cream-dim">
                {project.tagline}
              </p>

              <p className="mt-5 text-pretty text-sm leading-relaxed text-muted">
                {project.body}
              </p>

              {/* Tags */}
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-muted transition-colors duration-500 group-hover:border-line-strong"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              {/* Links */}
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-7">
                {project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs tracking-wide text-cream-dim transition-colors duration-300 hover:text-acid"
                  >
                    GitHub →
                  </a>
                ) : null}
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs tracking-wide text-cream-dim transition-colors duration-300 hover:text-acid"
                  >
                    Live demo →
                  </a>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Footer link */}
      <Reveal delay={0.1}>
        <div className="mt-14 border-t border-line pt-8">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-sm tracking-wide text-cream-dim transition-colors duration-300 hover:text-cream"
          >
            See all repositories
            <span className="text-acid transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}

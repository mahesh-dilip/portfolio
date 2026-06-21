import { skills, certifications } from "@/content/profile";
import { Reveal } from "@/components/motion-primitives";

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      <Reveal>
        <p className="eyebrow mb-7 flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-acid" />
          05 / Toolkit
        </p>
        <h2 className="max-w-[14ch] font-display text-[clamp(2.2rem,5.5vw,4rem)] font-light leading-[1.0] tracking-[-0.02em] text-balance">
          The stack.
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-16">
        <dl className="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <div
              key={group.group}
              className="border-t border-line pt-6"
            >
              <dt className="mb-5 flex items-baseline gap-3 font-mono text-xs uppercase tracking-widest text-muted">
                <span className="text-acid">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {group.group}
              </dt>
              <dd>
                <ul className="space-y-2.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="text-pretty text-sm leading-snug text-cream-dim"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {certifications.length > 0 && (
        <Reveal delay={0.15} className="mt-16">
          <div className="border-t border-line pt-6">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              <span className="mr-3 text-cream-dim">Certifications</span>
              {certifications.join(" · ")}
            </p>
          </div>
        </Reveal>
      )}
    </section>
  );
}

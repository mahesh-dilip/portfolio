"use client";

import { profile } from "@/content/profile";
import { Reveal } from "@/components/motion-primitives";
import { ArrowUpRight, Mail, Sparkles } from "lucide-react";

function openChat() {
  window.dispatchEvent(new CustomEvent("open-chat"));
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      <Reveal>
        <p className="eyebrow mb-7 flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-acid" />
          06 / Contact
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="max-w-[18ch] font-display text-[clamp(2.6rem,8vw,6.2rem)] font-light leading-[0.98] tracking-[-0.02em] text-balance">
          Let&apos;s build{" "}
          <em className="italic text-acid [font-variation-settings:'WONK'_1]">
            something
          </em>
          .
        </h2>
      </Reveal>

      <Reveal delay={0.16}>
        <p className="mt-8 max-w-[48ch] text-pretty text-lg leading-relaxed text-cream-dim">
          Founding AI Engineer in {profile.location}, available for
          applied-AI roles. If you&apos;re building something ambitious with
          agents, RAG, or streaming systems — I&apos;d like to hear about it.
        </p>
      </Reveal>

      <Reveal delay={0.22}>
        <div className="mt-11 flex flex-wrap items-center gap-4">
          <a
            href={profile.links.email}
            className="group inline-flex items-center gap-2.5 rounded-full bg-acid px-6 py-3.5 text-sm font-medium text-ink transition-transform duration-300 hover:-translate-y-0.5"
          >
            <Mail className="h-4 w-4" />
            {profile.email}
          </a>
          <button
            onClick={openChat}
            className="inline-flex items-center gap-2.5 rounded-full border border-line-strong px-6 py-3.5 text-sm text-cream-dim transition-colors duration-300 hover:border-cream hover:text-cream"
          >
            <Sparkles className="h-4 w-4 text-acid" />
            Ask my AI anything
          </button>
        </div>
      </Reveal>

      <Reveal delay={0.28}>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-widest text-muted">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-cream"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 text-acid transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-cream"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5 text-acid transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </Reveal>

      <footer className="mt-24 flex flex-col gap-3 border-t border-line pt-8 font-mono text-xs uppercase tracking-widest text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>
          © 2026 {profile.name} · {profile.location}
        </span>
        <span>Built with Next.js · Three.js · Claude</span>
      </footer>
    </section>
  );
}

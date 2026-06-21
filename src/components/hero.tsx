"use client";

import dynamic from "next/dynamic";
import { motion, stagger, item } from "./motion-primitives";
import { profile } from "@/content/profile";
import { ArrowDown, Sparkles } from "lucide-react";

const ThreeField = dynamic(() => import("./three-field"), { ssr: false });

function openChat() {
  window.dispatchEvent(new CustomEvent("open-chat"));
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden">
      {/* WebGL field */}
      <div className="absolute inset-0 z-0">
        <ThreeField />
      </div>
      {/* readability masks */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-ink/70 via-ink/30 to-ink" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-ink/80 via-transparent to-transparent" />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-24"
      >
        <motion.p variants={item} className="eyebrow mb-7 flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-acid" />
          {profile.name}
        </motion.p>

        <motion.h1
          variants={item}
          className="max-w-[16ch] font-display text-[clamp(2.7rem,7.5vw,6.4rem)] font-light leading-[0.98] tracking-[-0.02em] text-balance"
        >
          I build production{" "}
          <em className="italic text-acid [font-variation-settings:'WONK'_1]">
            multi-agent
          </em>{" "}
          LLM systems.
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-8 max-w-[52ch] text-pretty text-lg leading-relaxed text-cream-dim"
        >
          Founding AI Engineer. I took{" "}
          <span className="text-cream">RevGeni</span> from proof-of-concept to a
          production multi-tenant SaaS in six months as the sole builder — the
          agents, the streaming RAG, and the contract-first API underneath.
        </motion.p>

        <motion.div variants={item} className="mt-11 flex flex-wrap items-center gap-4">
          <button
            onClick={openChat}
            className="group inline-flex items-center gap-2.5 rounded-full bg-acid px-6 py-3.5 text-sm font-medium text-ink transition-transform duration-300 hover:-translate-y-0.5"
          >
            <Sparkles className="h-4 w-4" />
            Ask my AI anything
          </button>
          <a
            href="#revgeni"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm text-cream-dim transition-colors duration-300 hover:border-cream hover:text-cream"
          >
            See what I&apos;ve built
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-20 flex items-center gap-3 font-mono text-xs text-muted"
        >
          <ArrowDown className="h-4 w-4 animate-bounce text-acid" />
          <span className="tracking-widest">{profile.location.toUpperCase()} · AVAILABLE FOR APPLIED-AI ROLES</span>
        </motion.div>
      </motion.div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";

const links = [
  { href: "#revgeni", label: "RevGeni" },
  { href: "#work", label: "Applications" },
  { href: "#experience", label: "Experience" },
  { href: "#business", label: "Business" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-line bg-ink/70 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-acid font-mono text-xs font-bold text-ink">
            M
          </span>
          <span className="font-mono text-sm tracking-tight text-cream">
            {profile.name}
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-cream"
            >
              {l.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => window.dispatchEvent(new CustomEvent("open-chat"))}
          className="rounded-full border border-line-strong px-4 py-2 font-mono text-xs uppercase tracking-widest text-cream transition-colors hover:border-acid hover:text-acid"
        >
          Ask&nbsp;AI
        </button>
      </nav>
    </header>
  );
}

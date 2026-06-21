# mahesh-portfolio

Personal site for **Mahesh Dilip** — Founding AI Engineer. A minimal, editorial-dark
portfolio with a WebGL hero and an "ask me anything" AI assistant trained on my work.

**Live:** _(deploying)_

## Highlights

- **AI assistant** — a streaming [Claude](https://www.anthropic.com/) RAG chat (`/api/chat`)
  grounded in a structured knowledge base of my experience and projects.
- **WebGL hero** — a generative point-field built with Three.js / React Three Fiber.
- **Editorial design** — Fraunces / Hanken Grotesk / JetBrains Mono, ink + warm cream
  + a single acid-lime signal color. Motion via Framer Motion.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Three.js ·
`@react-three/fiber` · Framer Motion · Anthropic SDK.

## Local development

```bash
npm install
cp .env.example .env.local   # add your ANTHROPIC_API_KEY to enable the chat
npm run dev
```

The site runs without a key — the chat just shows an "email me instead" fallback
until `ANTHROPIC_API_KEY` is set.

## Content

All site content lives in [`src/content/profile.ts`](src/content/profile.ts) — a single
source of truth that feeds both the page and the AI assistant's knowledge base.

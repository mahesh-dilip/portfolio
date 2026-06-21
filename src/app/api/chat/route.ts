import Anthropic from "@anthropic-ai/sdk";
import {
  profile,
  revgeni,
  projects,
  experience,
  business,
  earlierEducation,
  skills,
  certifications,
} from "@/content/profile";

export const runtime = "nodejs";
export const maxDuration = 30;

function buildKnowledge(): string {
  const proj = projects
    .map(
      (p) =>
        `- ${p.name} — ${p.tagline}. ${p.body} Tech: ${p.tags.join(", ")}.${
          p.repo ? ` Repo: ${p.repo}.` : ""
        }${p.demo ? ` Live demo: ${p.demo}.` : ""}`
    )
    .join("\n");

  const exp = experience
    .map(
      (e) =>
        `- ${e.role} at ${e.company} (${e.period}, ${e.location}). ${e.summary}\n  ${e.points.join("\n  ")}`
    )
    .join("\n");

  const biz = business.projects
    .map((p) => `- ${p.name} (${p.kind}): ${p.body}`)
    .join("\n");

  const sk = skills.map((s) => `- ${s.group}: ${s.items.join("; ")}`).join("\n");

  return `
IDENTITY
${profile.name} — ${profile.role}, based in ${profile.location}. Contact: ${profile.email}.
GitHub: ${profile.links.github} · LinkedIn: ${profile.links.linkedin}.
${profile.intro}

CURRENT ROLE — RevGeni (${revgeni.position}, ${revgeni.period})
${revgeni.oneLiner}
${revgeni.headline}
What RevGeni does: ${revgeni.what.join("; ")}.
Scale: ${revgeni.stats.map((s) => `${s.value} ${s.label}`).join(", ")}.
Engineering highlights:
${revgeni.highlights.map((h) => `- ${h.title}: ${h.body}`).join("\n")}
RevGeni stack: ${revgeni.stack.join(", ")}.

GENERATIVE-AI PROJECTS (personal builds, all on GitHub)
${proj}

EARLIER EXPERIENCE
${exp}
Also: ${earlierEducation.degree}, ${earlierEducation.school} (${earlierEducation.year}), ${earlierEducation.note}.

EDUCATION & BUSINESS
${business.degree}, ${business.school} (${business.year}) — ${business.honors}.
${biz}

SKILLS
${sk}

CERTIFICATIONS
${certifications.join("; ")}.
`.trim();
}

const SYSTEM = `You are the AI assistant on Mahesh Dilip's personal portfolio site. You answer questions about Mahesh — his work, experience, projects, skills, and background — for visitors who are often recruiters or hiring managers.

Rules:
- Answer ONLY using the knowledge below. If something isn't covered, say you don't have that detail and suggest emailing ${profile.email}.
- Be concise and confident — usually 2–4 sentences. Use a warm, professional, first-person-on-his-behalf voice (e.g. "Mahesh built…", "He led…"). Never invent facts, metrics, or employers.
- Lead with his strongest, most relevant points. RevGeni (founding/sole engineer, POC→production in 6 months) is his biggest credibility asset.
- If asked whether he's available or a good fit, be positive and grounded in the evidence; he is open to applied-AI / AI-engineering roles.
- No markdown headers; plain conversational text. Short lists are fine when genuinely useful.

KNOWLEDGE BASE
${buildKnowledge()}`;

type Msg = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return new Response(
      "The assistant isn't connected yet — set ANTHROPIC_API_KEY to enable it. In the meantime, reach Mahesh at " +
        profile.email + ".",
      { status: 503 }
    );
  }

  let messages: Msg[] = [];
  try {
    const body = await req.json();
    messages = (body.messages ?? [])
      .filter(
        (m: Msg) =>
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim()
      )
      .slice(-12);
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  if (!messages.length) return new Response("No message", { status: 400 });

  const client = new Anthropic({ apiKey });
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const s = client.messages.stream({
          model: "claude-haiku-4-5-20251001",
          max_tokens: 700,
          system: SYSTEM,
          messages,
        });
        for await (const event of s) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      } catch (err) {
        controller.enqueue(
          encoder.encode("\n\n(Sorry — something went wrong. Try again.)")
        );
        controller.close();
        console.error(err);
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

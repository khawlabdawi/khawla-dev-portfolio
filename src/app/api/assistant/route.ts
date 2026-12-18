import { NextResponse } from "next/server";
import { ASSISTANT_SYSTEM_PROMPT } from "@/data/assistantKnowledge";

// موديل اقتصادي وسريع — مناسب لأسئلة وأجوبة قصيرة عن موقع شخصي.
// إذا حبيتي جودة ردود أعلى (على حساب التكلفة)، بدّليه لـ "claude-sonnet-5".
// راجعي قائمة الموديلات المحدثة دائماً على: https://docs.claude.com/en/docs/about-claude/models
const MODEL = "claude-haiku-4-5-20251001";
const MAX_HISTORY_MESSAGES = 12; // يمنع إن المحادثة تطول كتير وتكلف أكتر
const MAX_MESSAGE_LENGTH = 800;

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(request: Request) {
  let body: { messages?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (!Array.isArray(body.messages)) {
    return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
  }

  // تنظيف وتحديد المحادثة القادمة من الواجهة قبل إرسالها
  const messages: ChatMessage[] = (body.messages as ChatMessage[])
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-MAX_HISTORY_MESSAGES)
    .map((m) => ({
      role: m.role,
      content: m.content.slice(0, MAX_MESSAGE_LENGTH),
    }));

  if (messages.length === 0) {
    return NextResponse.json({ error: "No message provided" }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error("Missing ANTHROPIC_API_KEY");
    return NextResponse.json({ error: "Server not configured" }, { status: 500 });
  }

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 400,
      system: ASSISTANT_SYSTEM_PROMPT,
      messages,
    }),
  });

  if (!res.ok) {
    console.error("Anthropic API error:", res.status, await res.text());
    return NextResponse.json({ error: "Failed to get a response" }, { status: 502 });
  }

  const data = await res.json();
  const reply = data.content?.[0]?.type === "text" ? data.content[0].text : "";

  return NextResponse.json({ reply });
}
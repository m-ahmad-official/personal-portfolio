import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { buildSystemPrompt } from "@/lib/chatbot-context";
import { logMessage } from "@/lib/db";

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct:free";
const OPENROUTER_BASE_URL = process.env.OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1";

type ChatMessage = { role: "user" | "assistant"; content: string };

interface ChatRequestBody {
  message: string;
  history?: ChatMessage[];
  sessionId?: string;
}

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!OPENROUTER_API_KEY) {
          return json({ error: "Chatbot is not configured yet." }, 500);
        }

        let body: ChatRequestBody;
        try {
          body = await request.json();
        } catch {
          return json({ error: "Invalid request body." }, 400);
        }

        const message = (body.message || "").trim();
        if (!message) {
          return json({ error: "Message is required." }, 400);
        }

        const sessionId = body.sessionId || crypto.randomUUID();
        const history = Array.isArray(body.history) ? body.history.slice(-10) : [];

        const messages = [
          { role: "system" as const, content: buildSystemPrompt() },
          ...history,
          { role: "user" as const, content: message },
        ];

        await logMessage(sessionId, "user", message);

        try {
          const res = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${OPENROUTER_API_KEY}`,
              // Recommended by OpenRouter for routing/analytics on their end.
              "HTTP-Referer": "https://muhammad-ahmed-portfolio.vercel.app",
              "X-Title": "Muhammad Ahmed Portfolio Chatbot",
            },
            body: JSON.stringify({
              model: OPENROUTER_MODEL,
              messages,
              temperature: 0.6,
              max_tokens: 400,
            }),
          });

          if (!res.ok) {
            const errText = await res.text();
            console.error("OpenRouter error:", res.status, errText);
            return json(
              { error: "The assistant is temporarily unavailable. Please try again." },
              502,
            );
          }

          const data = await res.json();
          const reply: string =
            data?.choices?.[0]?.message?.content?.trim() ||
            "Sorry, I couldn't come up with a response. Please try again.";

          await logMessage(sessionId, "assistant", reply);

          return json({ reply, sessionId });
        } catch (err) {
          console.error("chat handler error:", err);
          return json(
            { error: "The assistant is temporarily unavailable. Please try again." },
            502,
          );
        }
      },
    },
  },
});

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

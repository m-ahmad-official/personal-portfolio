import { neon } from "@neondatabase/serverless";

// DATABASE_URL comes from Neon (Vercel Environment Variables).
// If it's not set, chat logging is silently skipped — the chatbot still works,
// it just won't have persistent history/analytics.
const DATABASE_URL = process.env.DATABASE_URL;

let initialized = false;

function getSql() {
  if (!DATABASE_URL) return null;
  return neon(DATABASE_URL);
}

async function ensureSchema() {
  if (initialized) return;
  const sql = getSql();
  if (!sql) return;
  await sql`
    CREATE TABLE IF NOT EXISTS chat_messages (
      id BIGSERIAL PRIMARY KEY,
      session_id TEXT NOT NULL,
      role TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `;
  initialized = true;
}

export async function logMessage(sessionId: string, role: "user" | "assistant", content: string) {
  try {
    const sql = getSql();
    if (!sql) return;
    await ensureSchema();
    await sql`
      INSERT INTO chat_messages (session_id, role, content)
      VALUES (${sessionId}, ${role}, ${content})
    `;
  } catch (err) {
    // Logging failures should never break the chat response.
    console.error("chat log error:", err);
  }
}

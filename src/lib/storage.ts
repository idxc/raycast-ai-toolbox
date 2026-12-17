// Chat history persistence via Raycast LocalStorage.
// Stores only non-sensitive conversation content (queries, answers, reasoning,
// model, status). API keys live exclusively in password preferences and are
// NEVER written here.

import { LocalStorage } from "@raycast/api";
import { Turn, TurnStatus } from "../types";

const HISTORY_KEY = "raycast-ai-toolbox.history.v1";
const MAX_STORED_TURNS = 100;

function toTurn(raw: Partial<Turn>): Turn {
  const status: TurnStatus =
    raw.status === "streaming" ? "stopped" : raw.status ?? "complete";
  return {
    id: typeof raw.id === "number" ? raw.id : 0,
    query: typeof raw.query === "string" ? raw.query : "",
    answer: typeof raw.answer === "string" ? raw.answer : "",
    reasoning: typeof raw.reasoning === "string" ? raw.reasoning : "",
    model: typeof raw.model === "string" ? raw.model : "",
    status,
    error: typeof raw.error === "string" ? raw.error : undefined,
  };
}

export async function loadHistory(): Promise<Turn[]> {
  const raw = await LocalStorage.getItem<string>(HISTORY_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((t): t is Partial<Turn> => typeof t === "object" && t !== null)
      .map(toTurn);
  } catch {
    return [];
  }
}

export async function saveHistory(turns: Turn[]): Promise<void> {
  const trimmed: Turn[] = turns.slice(-MAX_STORED_TURNS).map((t) => ({
    id: t.id,
    query: t.query,
    answer: t.answer,
    reasoning: t.reasoning,
    model: t.model,
    status: t.status === "streaming" ? "stopped" : t.status,
    error: t.error,
  }));
  await LocalStorage.setItem(HISTORY_KEY, JSON.stringify(trimmed));
}

export async function clearHistory(): Promise<void> {
  await LocalStorage.removeItem(HISTORY_KEY);
}

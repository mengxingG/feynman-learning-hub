/** 学习对话 / 资料解析可选大模型（前后端 id 须一致） */
export const CHAT_MODEL_OPTIONS = [
  { id: "deepseek-v4-pro", label: "DeepSeek V4-Pro" },
  { id: "gemini-3.5-flash", label: "Gemini" },
  { id: "qwen3.7-max", label: "Qwen3.7-Max" },
] as const;

export type ChatModelId = (typeof CHAT_MODEL_OPTIONS)[number]["id"];

export const DEFAULT_CHAT_MODEL_ID: ChatModelId = "deepseek-v4-pro";

const CHAT_MODEL_ID_SET = new Set<string>(CHAT_MODEL_OPTIONS.map((o) => o.id));

export function resolveChatModelId(raw: unknown): ChatModelId {
  const s = typeof raw === "string" ? raw.trim() : "";
  if (CHAT_MODEL_ID_SET.has(s)) return s as ChatModelId;
  if (s === "deepseek-chat" || s.startsWith("deepseek-v4")) return "deepseek-v4-pro";
  if (s.startsWith("gemini")) return "gemini-3.5-flash";
  if (s.startsWith("qwen")) return "qwen3.7-max";
  return DEFAULT_CHAT_MODEL_ID;
}

export function getChatModelLabel(id: string): string {
  return CHAT_MODEL_OPTIONS.find((o) => o.id === id)?.label ?? id;
}

export function isGeminiChatModel(id: string): boolean {
  return id === "gemini-3.5-flash" || id.startsWith("gemini-");
}

export function isDeepSeekChatModel(id: string): boolean {
  return id === "deepseek-v4-pro" || id === "deepseek-chat" || id.startsWith("deepseek-v4");
}

export function isQwenChatModel(id: string): boolean {
  return id === "qwen3.7-max" || id.startsWith("qwen");
}

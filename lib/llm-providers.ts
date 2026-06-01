import { createOpenAI } from "@ai-sdk/openai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { ProxyAgent, fetch as undiciFetch } from "undici";
import type { LanguageModel } from "ai";
import {
  type ChatModelId,
  isDeepSeekChatModel,
  isGeminiChatModel,
  isQwenChatModel,
} from "@/lib/chat-models";
import {
  DASHSCOPE_BASE_URL,
  DEEPSEEK_BASE_URL,
  DEEPSEEK_PRO_MODEL,
  GEMINI_FLASH_MODEL,
  GEMINI_OPENAI_BASE_URL,
  QWEN_MAX_MODEL,
} from "@/lib/llm-config";
import { getGeminiApiKey, getGoogleGenerativeAiSdkBaseUrl } from "@/lib/gemini-server-config";

/** 仅本地 dev（next dev）或显式 GOOGLE_AI_USE_PROXY=1 时对 Gemini 走代理；线上默认直连 */
const useGoogleAiProxy =
  process.env.NODE_ENV === "development" ||
  process.env.GOOGLE_AI_USE_PROXY === "1";

const googleAiProxyUrl =
  process.env.GOOGLE_AI_PROXY_URL ?? "http://127.0.0.1:7897";

function googleAiProxyFetch(url: string | URL | Request, init?: RequestInit) {
  return undiciFetch(
    url as Parameters<typeof undiciFetch>[0],
    {
      ...init,
      dispatcher: new ProxyAgent(googleAiProxyUrl),
    } as Parameters<typeof undiciFetch>[1]
  ) as unknown as Promise<Response>;
}

const proxyFetch = useGoogleAiProxy ? googleAiProxyFetch : undefined;

const deepseekClient = createOpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: DEEPSEEK_BASE_URL,
  ...(proxyFetch ? { fetch: proxyFetch as typeof fetch } : {}),
});

const geminiClient = createOpenAI({
  apiKey: getGeminiApiKey(),
  baseURL: GEMINI_OPENAI_BASE_URL,
  ...(proxyFetch ? { fetch: proxyFetch as typeof fetch } : {}),
});

const qwenClient = createOpenAI({
  apiKey: process.env.DASHSCOPE_API_KEY,
  baseURL: DASHSCOPE_BASE_URL,
});

/** PDF 视觉解析等需 Google File API 的场景，仍用 @ai-sdk/google */
export function createGeminiGoogleProvider() {
  return createGoogleGenerativeAI({
    apiKey: getGeminiApiKey(),
    baseURL: getGoogleGenerativeAiSdkBaseUrl(),
    ...(proxyFetch ? { fetch: proxyFetch as typeof fetch } : {}),
  });
}

export function getDeepSeekChatModel(modelId = DEEPSEEK_PRO_MODEL): LanguageModel {
  return deepseekClient.chat(modelId);
}

export function getGeminiChatModel(modelId = GEMINI_FLASH_MODEL): LanguageModel {
  return geminiClient.chat(modelId);
}

export function getQwenChatModel(modelId = QWEN_MAX_MODEL): LanguageModel {
  return qwenClient.chat(modelId);
}

export type ChatEngine = "deepseek" | "gemini" | "qwen";

export function resolveChatLanguageModel(modelId: ChatModelId): {
  engine: ChatEngine;
  model: LanguageModel;
} {
  if (isDeepSeekChatModel(modelId)) {
    if (!process.env.DEEPSEEK_API_KEY?.trim()) {
      throw new Error("Missing DEEPSEEK_API_KEY");
    }
    return { engine: "deepseek", model: getDeepSeekChatModel(modelId) };
  }
  if (isQwenChatModel(modelId)) {
    if (!process.env.DASHSCOPE_API_KEY?.trim()) {
      throw new Error("Missing DASHSCOPE_API_KEY");
    }
    return { engine: "qwen", model: getQwenChatModel(modelId) };
  }
  if (isGeminiChatModel(modelId)) {
    if (!(process.env.GEMINI_API_KEY ?? process.env.GOOGLE_GENERATIVE_AI_API_KEY)?.trim()) {
      throw new Error("Missing GEMINI_API_KEY or GOOGLE_GENERATIVE_AI_API_KEY");
    }
    return { engine: "gemini", model: getGeminiChatModel(modelId) };
  }
  throw new Error(`Unsupported model: ${modelId}`);
}

export function resolveDeepSeekFallbackModel() {
  if (!process.env.DEEPSEEK_API_KEY?.trim()) {
    throw new Error("Missing DEEPSEEK_API_KEY");
  }
  return { engine: "deepseek" as const, model: getDeepSeekChatModel(DEEPSEEK_PRO_MODEL) };
}

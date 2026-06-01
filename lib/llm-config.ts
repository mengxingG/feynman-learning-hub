/**
 * 各模型 base URL 与默认 model id（对齐 interview-os 约定）。
 * DeepSeek / Gemini / Qwen 分别走 OpenAI 兼容端点。
 */

export const DEEPSEEK_BASE_URL =
  process.env.DEEPSEEK_BASE_URL?.trim() || "https://api.deepseek.com";

/** Gemini OpenAI 兼容端点（对齐 interview-os） */
export const GEMINI_OPENAI_BASE_URL =
  process.env.GEMINI_BASE_URL?.trim() ||
  "https://generativelanguage.googleapis.com/v1beta/openai/";

export const DASHSCOPE_BASE_URL =
  process.env.DASHSCOPE_BASE_URL?.trim() ||
  "https://dashscope.aliyuncs.com/compatible-mode/v1";

export const DEEPSEEK_PRO_MODEL =
  process.env.DEEPSEEK_PRO_MODEL?.trim() || "deepseek-v4-pro";

export const GEMINI_FLASH_MODEL =
  process.env.GEMINI_FLASH_MODEL?.trim() || "gemini-3.5-flash";

export const QWEN_MAX_MODEL = process.env.QWEN_MAX_MODEL?.trim() || "qwen3.7-max";

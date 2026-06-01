/**
 * 阿里云 DashScope TTS（语音合成）接口
 * 模型：qwen3-tts-flash
 * 默认音色：Cherry（中文女声）
 *
 * 接收 JSON：{ text: string, voice?: string, speed?: number, volume?: number, pitch?: number }
 * 返回 JSON：{ audioBase64: string }（Base64 编码的 MP3 音频）
 */

import { synthesizeWithDashScopeTts } from "@/lib/dashscope-voice";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_TEXT_LENGTH = 1200;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const text = String(body.text ?? "").trim();
  if (!text) {
    return Response.json({ error: "Missing text field." }, { status: 400 });
  }

  if (text.length > MAX_TEXT_LENGTH) {
    return Response.json(
      { error: `Text too long (${text.length} chars). Maximum is ${MAX_TEXT_LENGTH} characters.` },
      { status: 400 }
    );
  }

  const voice = typeof body.voice === "string" && body.voice.trim() ? body.voice.trim() : "Cherry";
  const speed = typeof body.speed === "number" ? Math.max(0.5, Math.min(2.0, body.speed)) : 1.0;
  const volume = typeof body.volume === "number" ? Math.max(0, Math.min(100, Math.round(body.volume))) : 50;
  const pitch = typeof body.pitch === "number" ? Math.max(-500, Math.min(500, Math.round(body.pitch))) : 0;

  try {
    const result = await synthesizeWithDashScopeTts({ text, voice, speed, volume, pitch });
    return Response.json({ audioBase64: result.audioBase64 });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    console.error("[tts] DashScope synthesis failed:", msg);
    return Response.json({ error: "synthesis_failed", detail: msg }, { status: 502 });
  }
}

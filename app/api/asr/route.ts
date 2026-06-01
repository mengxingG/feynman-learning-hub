/**
 * 阿里云 DashScope ASR（语音识别）接口
 * 模型：qwen3-asr-flash
 *
 * 前端通过 MediaRecorder 录制音频，以 FormData 上传到本接口，
 * 后端直接将 File 对象以 FormData 形式转发到 DashScope 识别。
 */

import { transcribeWithDashScopeAsr } from "@/lib/dashscope-voice";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_AUDIO_BYTES = 25 * 1024 * 1024;

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ error: "Invalid form data." }, { status: 400 });
  }

  const file = form.get("file");
  if (!(file instanceof File)) {
    return Response.json({ error: "Missing audio file." }, { status: 400 });
  }

  if (file.size > MAX_AUDIO_BYTES) {
    return Response.json({ error: "Audio too large." }, { status: 413 });
  }

  if (file.size === 0) {
    return Response.json({ error: "Empty audio." }, { status: 400 });
  }

  try {
    const result = await transcribeWithDashScopeAsr(file);
    return Response.json({
      text: result.text,
      sentences: result.sentences ?? null,
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    console.error("[asr] DashScope transcription failed:", msg);
    return Response.json(
      { error: "transcription_failed", detail: msg },
      { status: 502 }
    );
  }
}

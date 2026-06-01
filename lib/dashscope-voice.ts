/**
 * 阿里云 DashScope（通义千问）语音服务：
 * - ASR（语音识别）：qwen3-asr-flash
 * - TTS（语音合成）：qwen3-tts-flash
 *
 * 依赖环境变量：DASHSCOPE_API_KEY
 */

const DASHSCOPE_BASE = "https://dashscope.aliyuncs.com";

function getApiKey(): string {
  const key = process.env.DASHSCOPE_API_KEY?.trim();
  if (!key) throw new Error("Missing DASHSCOPE_API_KEY");
  return key;
}

// ============================================================
// ASR — 语音识别
// ============================================================

export type DashScopeAsrResult = {
  text: string;
  /** 句子级时间戳 */
  sentences?: Array<{
    text: string;
    begin_time: number;
    end_time: number;
  }>;
};

/**
 * 调用 DashScope ASR（qwen3-asr-flash）识别音频。
 *
 * 使用原生 FormData 上传文件，符合阿里云 compatible-mode 接口规范。
 *
 * @param audioFile - 音频 File 对象（来自前端 FormData）
 */
export async function transcribeWithDashScopeAsr(
  audioFile: File
): Promise<DashScopeAsrResult> {
  const apiKey = getApiKey();

  const formData = new FormData();
  formData.append("file", audioFile);
  formData.append("model", "qwen3-asr-flash");

  const res = await fetch(
    `${DASHSCOPE_BASE}/compatible-mode/v1/audio/transcriptions`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
      // 不手动设置 Content-Type，让 fetch 自动生成带 boundary 的 multipart/form-data
      body: formData,
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(
      `DashScope ASR HTTP ${res.status}: ${errText.slice(0, 400)}`
    );
  }

  const json = (await res.json()) as {
    output?: {
      text?: string;
      sentences?: Array<{
        text: string;
        begin_time: number;
        end_time: number;
      }>;
    };
  };

  const text = json.output?.text?.trim() ?? "";
  if (!text) throw new Error("DashScope ASR returned empty result");

  return {
    text,
    sentences: json.output?.sentences,
  };
}

// ============================================================
// TTS — 语音合成
// ============================================================

export type DashScopeTtsOptions = {
  text: string;
  /** 默认 "Cherry"（中文女声） */
  voice?: string;
  /** 语速，0.5～2.0，默认 1.0 */
  speed?: number;
  /** 音量，0～100，默认 50 */
  volume?: number;
  /** 音高，-500～500，默认 0 */
  pitch?: number;
};

export type DashScopeTtsResult = {
  /** Base64 编码的 MP3 音频数据 */
  audioBase64: string;
};

/**
 * 调用 DashScope TTS（qwen3-tts-flash）合成语音。
 * 每次最多 1200 字符。
 */
export async function synthesizeWithDashScopeTts(
  options: DashScopeTtsOptions
): Promise<DashScopeTtsResult> {
  const apiKey = getApiKey();
  const { text, voice = "Cherry", speed = 1.0, volume = 50, pitch = 0 } =
    options;

  if (text.length > 1200) {
    throw new Error(
      `TTS text exceeds 1200 characters (got ${text.length})`
    );
  }

  const body = {
    model: "qwen3-tts-flash",
    input: {
      text,
    },
    parameters: {
      voice,
      speed,
      volume,
      pitch,
      format: "mp3",
    },
  };

  const res = await fetch(`${DASHSCOPE_BASE}/compatible-mode/v1/audio/tts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(
      `DashScope TTS HTTP ${res.status}: ${errText.slice(0, 400)}`
    );
  }

  const json = (await res.json()) as {
    output?: { audio?: string };
  };

  const audioBase64 = json.output?.audio ?? "";
  if (!audioBase64) throw new Error("DashScope TTS returned empty audio");

  return { audioBase64 };
}

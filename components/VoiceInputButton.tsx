"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, Mic, MicOff, Square } from "lucide-react";

/**
 * 语音输入按钮组件
 *
 * 使用浏览器原生 MediaRecorder API 录制音频（16000Hz 采样率、单声道、webm 格式），
 * 录制完成后将音频 Blob 发送到 /api/asr 进行识别，返回识别文本。
 *
 * 支持两种模式：
 * - 点击模式：点击开始录音，再次点击结束录音
 * - 按住说话模式：按住按钮录音，松开结束录音（需设置 pressToTalk=true）
 *
 * 最大录音时长：120 秒
 */

export type VoiceInputButtonProps = {
  /** 识别完成后回调，传入识别文本 */
  onTranscript: (text: string) => void;
  /** 是否禁用 */
  disabled?: boolean;
  /** 按住说话模式（默认 false，即点击模式） */
  pressToTalk?: boolean;
  /** 最大录音时长（毫秒），默认 120000（120 秒） */
  maxRecordingMs?: number;
  /** 按钮尺寸，默认 "md" */
  size?: "sm" | "md" | "lg";
  /** 自定义样式类名 */
  className?: string;
};

type VoiceState = "idle" | "recording" | "processing";

const MAX_RECORDING_MS = 120_000;

export function VoiceInputButton({
  onTranscript,
  disabled = false,
  pressToTalk = false,
  maxRecordingMs = MAX_RECORDING_MS,
  size = "md",
  className = "",
}: VoiceInputButtonProps) {
  const [state, setState] = useState<VoiceState>("idle");
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordingTimerRef = useRef<number | null>(null);
  const maxTimerRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);
  const stopRequestedRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cleanup = useCallback(() => {
    if (maxTimerRef.current != null) {
      window.clearTimeout(maxTimerRef.current);
      maxTimerRef.current = null;
    }
    if (recordingTimerRef.current) {
      window.clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        /* noop */
      }
    }
    mediaRecorderRef.current = null;
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    audioChunksRef.current = [];
    stopRequestedRef.current = false;
  }, []);

  const transcribeAudio = useCallback(
    async (audioBlob: Blob) => {
      setState("processing");
      setError(null);
      try {
        const formData = new FormData();
        const ext = audioBlob.type.includes("webm") ? "webm" : "wav";
        formData.append(
          "file",
          new File([audioBlob], `voice.${ext}`, { type: audioBlob.type || "audio/webm" })
        );

        const res = await fetch("/api/asr", {
          method: "POST",
          body: formData,
        });

        const data = (await res.json()) as { text?: string; error?: string };
        if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);

        const text = (data.text ?? "").trim();
        if (!text) throw new Error("Empty ASR result");

        onTranscript(text);
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Unknown error";
        setError(msg);
      } finally {
        if (isMountedRef.current) setState("idle");
      }
    },
    [onTranscript]
  );

  const startRecording = useCallback(async () => {
    if (disabled || state !== "idle") return;
    setError(null);
    stopRequestedRef.current = false;
    audioChunksRef.current = [];

    if (typeof window === "undefined" || !navigator?.mediaDevices?.getUserMedia) {
      setError("当前浏览器不支持录音能力。请使用最新版 Chrome/Edge。");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          sampleRate: 16000,
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
        },
      });
      mediaStreamRef.current = stream;

      // 优先使用 webm/opus，否则降级
      let mimeType = "audio/webm;codecs=opus";
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "";
      }

      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        if (maxTimerRef.current != null) {
          window.clearTimeout(maxTimerRef.current);
          maxTimerRef.current = null;
        }
        const blob = new Blob(audioChunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        audioChunksRef.current = [];
        cleanup();

        if (!isMountedRef.current || !stopRequestedRef.current) return;
        if (blob.size === 0) {
          if (isMountedRef.current) setState("idle");
          return;
        }
        await transcribeAudio(blob);
      };

      recorder.start(250);
      setState("recording");
      setRecordingSeconds(0);

      if (recordingTimerRef.current) window.clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = window.setInterval(() => {
        setRecordingSeconds((s) => s + 1);
      }, 1000);

      // 最大录音时长限制
      maxTimerRef.current = window.setTimeout(() => {
        maxTimerRef.current = null;
        stopRecording();
      }, maxRecordingMs);
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      if (/permission|denied|notallowed/i.test(message)) {
        setError("麦克风权限被拒绝。请在浏览器设置中允许麦克风后重试。");
      } else {
        setError(`无法启动录音：${message || "未知错误"}`);
      }
      cleanup();
      if (isMountedRef.current) setState("idle");
    }
  }, [disabled, state, maxRecordingMs, cleanup, transcribeAudio]);

  const stopRecording = useCallback(() => {
    const recorder = mediaRecorderRef.current;
    if (!recorder || recorder.state === "inactive") return;
    stopRequestedRef.current = true;
    recorder.stop();
  }, []);

  // 按住说话模式
  const handlePointerDown = useCallback(() => {
    if (pressToTalk) void startRecording();
  }, [pressToTalk, startRecording]);

  const handlePointerUp = useCallback(() => {
    if (pressToTalk && state === "recording") stopRecording();
  }, [pressToTalk, state, stopRecording]);

  // 点击模式
  const handleClick = useCallback(() => {
    if (pressToTalk) return;
    if (state === "recording") {
      stopRecording();
    } else {
      void startRecording();
    }
  }, [pressToTalk, state, startRecording, stopRecording]);

  const sizeClasses = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
  };

  const iconSize = {
    sm: 14,
    md: 18,
    lg: 22,
  };

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <button
        type="button"
        disabled={disabled || state === "processing"}
        onClick={handleClick}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={pressToTalk && state === "recording" ? handlePointerUp : undefined}
        className={[
          "relative flex items-center justify-center rounded-full transition-all duration-200",
          sizeClasses[size],
          state === "recording"
            ? "bg-red-500/20 text-red-400 ring-2 ring-red-500/50 animate-pulse"
            : state === "processing"
              ? "bg-amber-500/10 text-amber-400 cursor-wait"
              : "bg-white/10 text-slate-300 hover:bg-white/20 hover:text-slate-100",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        ].join(" ")}
        title={
          state === "recording"
            ? `录音中 ${recordingSeconds}s，点击停止`
            : state === "processing"
              ? "识别中…"
              : pressToTalk
                ? "按住说话"
                : "点击录音"
        }
        aria-label={
          state === "recording"
            ? "停止录音"
            : state === "processing"
              ? "语音识别中"
              : "开始录音"
        }
      >
        {state === "processing" ? (
          <Loader2 size={iconSize[size]} className="animate-spin" />
        ) : state === "recording" ? (
          <Square size={iconSize[size]} />
        ) : (
          <Mic size={iconSize[size]} />
        )}
      </button>

      {state === "recording" && (
        <span className="mt-1 text-[10px] tabular-nums text-red-400">
          {recordingSeconds}s
        </span>
      )}

      {error && (
        <div className="absolute bottom-full left-1/2 z-10 mb-2 w-max max-w-[200px] -translate-x-1/2 rounded-lg border border-rose-500/25 bg-rose-500/10 px-3 py-1.5 text-[11px] text-rose-200 shadow-lg">
          {error}
          <button
            type="button"
            onClick={() => setError(null)}
            className="ml-1.5 text-rose-300 hover:text-rose-100"
            aria-label="关闭错误提示"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}

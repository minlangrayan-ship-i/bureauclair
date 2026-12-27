import { env, pipeline } from "@huggingface/transformers";
env.allowLocalModels = false;
env.backends.onnx.wasm!.numThreads = 1;
env.backends.onnx.wasm!.wasmPaths = import.meta.env.BASE_URL + "runtime/";
type ASR = (
  audio: Float32Array,
  options: Record<string, unknown>,
) => Promise<unknown>;
const loadPipeline = pipeline as unknown as (
  task: string,
  model: string,
  options: Record<string, unknown>,
) => Promise<ASR>;
// Modèles proposés, révisions figées. Mesure du 23/12/2026 sur 25 phrases
// françaises lues (FLEURS) : base 32 % de mots faux, small 14 %, tiny 170 %
// (tiny invente des phrases entières : il n’est plus proposé).
const models: Record<string, { id: string; revision: string }> = {
  base: {
    id: "Xenova/whisper-base",
    revision: "64da57285918e20ea79ea5c88eed7197933abaa8",
  },
  small: {
    id: "Xenova/whisper-small",
    revision: "2d67713f236afa48a18992566e7647f6ca848e13",
  },
};
let transcriber: ASR | undefined;
self.onmessage = async ({ data }) => {
  const start = performance.now();
  try {
    if (data.type === "load") {
      const model = models[data.model] ?? models.small;
      transcriber = await loadPipeline(
        "automatic-speech-recognition",
        model.id,
        {
          revision: model.revision,
          device: data.device || "wasm",
          dtype: "q8",
          progress_callback: (p: unknown) =>
            self.postMessage({ type: "progress", progress: p }),
        },
      );
      self.postMessage({ type: "ready", ms: performance.now() - start });
    } else if (data.type === "transcribe") {
      if (!transcriber) throw new Error("Moteur non chargé.");
      // Découpage en passages de 30 s : le texte de chaque passage est envoyé
      // dès qu'il est prêt, pour que la personne voie le résultat avancer.
      const audio: Float32Array = data.audio;
      const rate = 16000;
      const size = 30 * rate;
      const total = Math.max(1, Math.ceil(audio.length / size));
      const chunks: { timestamp: [number, number | null]; text: string }[] = [];
      const parts: string[] = [];
      for (let i = 0; i < total; i++) {
        const slice = audio.subarray(i * size, Math.min(audio.length, (i + 1) * size));
        if (slice.length < rate / 2) continue;
        const raw = await transcriber(slice, {
          language: data.language || "french",
          task: "transcribe",
          return_timestamps: true,
        });
        const out = (Array.isArray(raw) ? raw[0] : raw) as {
          text?: string;
          chunks?: { timestamp: [number, number | null]; text: string }[];
        };
        const offset = i * 30;
        const piece = (out.text || "").trim();
        if (piece) parts.push(piece);
        for (const c of out.chunks || [])
          chunks.push({
            text: c.text,
            timestamp: [
              (c.timestamp[0] ?? 0) + offset,
              c.timestamp[1] == null ? null : c.timestamp[1] + offset,
            ],
          });
        self.postMessage({
          type: "partial",
          text: parts.join(" "),
          chunks,
          done: i + 1,
          total,
          ms: performance.now() - start,
        });
      }
      self.postMessage({
        type: "result",
        result: { text: parts.join(" "), chunks },
        ms: performance.now() - start,
      });
    }
  } catch (error) {
    self.postMessage({
      type: "error",
      message: error instanceof Error ? error.message : String(error),
      ms: performance.now() - start,
    });
  }
};

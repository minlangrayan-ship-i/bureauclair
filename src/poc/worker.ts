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
      const result = await transcriber(data.audio, {
        language: data.language || "french",
        task: "transcribe",
        return_timestamps: true,
        chunk_length_s: 30,
        stride_length_s: 5,
      });
      self.postMessage({
        type: "result",
        result,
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

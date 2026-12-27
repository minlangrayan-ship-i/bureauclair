// Une réunion d'une heure : environ 30 à 60 Mo en MP3 ou M4A.
export const MAX_BYTES = 150 * 1024 * 1024;
export const MAX_SECONDS = 3600;
export function validateFile(file: Pick<File, "name" | "size" | "type">) {
  if (!file.size)
    return "Ce fichier est vide. Choisissez un enregistrement contenant de l’audio.";
  if (file.size > MAX_BYTES)
    return "Le fichier dépasse 150 Mo. Enregistrez une copie en MP3 ou M4A (plus légers que le WAV), ou découpez l’enregistrement, puis réessayez.";
  if (!/\.(wav|mp3|m4a|mp4|webm|ogg)$/i.test(file.name))
    return "Format non proposé. Choisissez WAV, MP3 ou M4A. MP4, WebM et OGG restent soumis aux codecs du navigateur.";
  if (
    file.type &&
    !/^(audio|video)\//.test(file.type) &&
    file.type !== "application/octet-stream"
  )
    return "Le type de fichier ne correspond pas à un audio ou une vidéo.";
  return "";
}
export async function probeDuration(file: File): Promise<number | null> {
  return new Promise((resolve) => {
    const audio = document.createElement("audio"),
      url = URL.createObjectURL(file);
    let settled = false;
    const done = (duration: number | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      audio.removeAttribute("src");
      audio.load();
      URL.revokeObjectURL(url);
      resolve(duration);
    };
    const timer = setTimeout(() => done(null), 5000);
    audio.preload = "metadata";
    audio.onloadedmetadata = () =>
      done(Number.isFinite(audio.duration) ? audio.duration : null);
    audio.onerror = () => done(null);
    audio.src = url;
  });
}
export async function decodeAudio(file: File) {
  const preliminary = await probeDuration(file);
  if (preliminary && preliminary > MAX_SECONDS)
    throw new Error(
      "Cet enregistrement dépasse 1 heure. Découpez une copie en parties d’une heure au plus.",
    );
  // Décodage directement à 16 kHz (le format attendu par le modèle) : pour
  // une heure d'audio, la mémoire passe d'environ 1,4 Go (48 kHz stéréo) à
  // environ 0,5 Go, puis 230 Mo une fois en mono.
  const context = new AudioContext({ sampleRate: 16000 });
  try {
    const decoded = await context.decodeAudioData(await file.arrayBuffer());
    if (decoded.duration > MAX_SECONDS)
      throw new Error(
        "Cet enregistrement dépasse 1 heure. Découpez une copie en parties d’une heure au plus.",
      );
    if (decoded.duration < 0.2)
      throw new Error("L’enregistrement est trop court pour être analysé.");
    const channels = decoded.numberOfChannels;
    const samples = new Float32Array(decoded.length);
    for (let c = 0; c < channels; c++) {
      const data = decoded.getChannelData(c);
      for (let i = 0; i < data.length; i++) samples[i] += data[i] / channels;
    }
    return { samples, duration: decoded.duration };
  } finally {
    await context.close();
  }
}
export const timecode = (seconds: number) =>
  `${Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0")}:${Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0")}`;

import type { AudioSource } from 'expo-audio';

// Keep each bundled require literal so Metro can resolve it at build time.
// Register a clip here only after its file has been added under assets/audio.
const narrationAssets: Partial<Record<string, AudioSource>> = {};

export function getNarrationAudio(storyId: string, pageNumber: number): AudioSource | undefined {
  const pageKey = String(pageNumber).padStart(2, '0');
  return narrationAssets[`${storyId}/${pageKey}`];
}

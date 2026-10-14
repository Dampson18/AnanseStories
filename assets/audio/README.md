# Story narration audio assets

Audio files belong in one folder per story ID. Add one file for each narrated page using a two-digit page number:

- `ananse-bald-head/01.m4a` through `ananse-bald-head/10.m4a`
- `ananse-pot-of-wisdom/01.m4a` through `ananse-pot-of-wisdom/12.m4a`
- `tortoise-and-drum/01.m4a` through `tortoise-and-drum/08.m4a`

## Recording format

Use `.m4a` files containing AAC audio, mono, 64 kbps. Keep each narration as a separate page clip, with clean starts/ends and no long silence. The application bundles these assets for offline playback.

## Missing narrations

No recordings are included yet. The reader uses the device's English text-to-speech voice until a recording is available; TTS works offline only if an English voice is installed on the device. A missing or malformed clip is never assumed to exist, and reading remains available without audio. Do not create zero-byte `.m4a` files: they are not valid audio containers and may fail native decoders.

When a real clip is added, register it in `src/data/narration.ts` with a literal `require()` for that exact file. This lets Metro bundle the recording for offline playback while safely omitting clips that have not been supplied yet.

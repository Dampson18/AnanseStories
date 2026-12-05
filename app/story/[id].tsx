import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAudioPlayer, useAudioPlayerStatus, type AudioSource } from 'expo-audio';
import * as Speech from 'expo-speech';
import { PageView } from '../../src/components/PageView';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { getStory, getStoryPages, stories } from '../../src/data/stories';
import { useReadingProgress } from '../../src/hooks/useReadingProgress';
import { colors } from '../../src/theme/colors';

export async function generateStaticParams(): Promise<{ id: string }[]> {
  return stories.filter((story) => story.format !== 'video').map((story) => ({ id: story.id }));
}

export default function StoryReaderScreen() {
  const { id: routeId } = useLocalSearchParams<{ id: string }>();
  const id = Array.isArray(routeId) ? routeId[0] : routeId;
  const story = id ? getStory(id) : undefined;
  const pages = useMemo(() => id ? getStoryPages(id) : [], [id]);
  const { progress, savePage } = useReadingProgress();
  const pageNumber = id && pages.length > 0 ? Math.min(progress[id] ?? 1, pages.length) : 1;
  const player = useAudioPlayer(null);
  const audioStatus = useAudioPlayerStatus(player);
  const loadedAudio = useRef<AudioSource | undefined>(undefined);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechRate, setSpeechRate] = useState(0.82);
  const [narrationError, setNarrationError] = useState(false);
  const [textSize, setTextSize] = useState(23);
  const [englishVoices, setEnglishVoices] = useState<Speech.Voice[]>([]);
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>();

  useEffect(() => {
    let active = true;
    Speech.getAvailableVoicesAsync().then((voices) => {
      if (!active) return;
      const installedEnglishVoices = voices
        .filter((voice) => /^en([_-]|$)/i.test(voice.language))
        .sort((left, right) => Number(right.quality === Speech.VoiceQuality.Enhanced) - Number(left.quality === Speech.VoiceQuality.Enhanced));
      setEnglishVoices(installedEnglishVoices);
      setSelectedVoiceId(installedEnglishVoices[0]?.identifier);
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  useEffect(() => () => {
    // useAudioPlayer owns and releases this player on unmount; do not call native methods here.
    void Speech.stop().catch(() => undefined);
  }, [player]);

  if (!story || pages.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.missing}>
          <Text style={styles.missingEmoji}>📚</Text>
          <Text style={styles.missingTitle}>Story not found</Text>
          <PrimaryButton label="Back to stories" onPress={() => router.replace('/')} />
        </View>
      </SafeAreaView>
    );
  }

  const currentPage = pages[pageNumber - 1];
  // Use the best installed English device voice with a slower, story-time cadence until human recordings are added.
  const speakCurrentPage = async () => {
    if (!currentPage) return;
    player.pause();
    await Speech.stop().catch(() => undefined);
    setNarrationError(false);
    setIsSpeaking(true);
    try {
      Speech.speak(currentPage.text, {
        language: 'en',
        voice: selectedVoiceId,
        rate: speechRate,
        pitch: 1.02,
        onDone: () => setIsSpeaking(false),
        onStopped: () => setIsSpeaking(false),
        onError: () => {
          setIsSpeaking(false);
          setNarrationError(true);
        },
      });
    } catch {
      setIsSpeaking(false);
      setNarrationError(true);
    }
  };

  const toggleNarration = () => {
    if (isSpeaking) {
      void Speech.stop().catch(() => undefined);
      setIsSpeaking(false);
      return;
    }
    if (audioStatus.playing) {
      player.pause();
      return;
    }
    if (currentPage.audio && !audioStatus.error) {
      try {
        if (loadedAudio.current !== currentPage.audio) {
          player.replace(currentPage.audio);
          loadedAudio.current = currentPage.audio;
        }
        player.setPlaybackRate(speechRate);
        player.play();
        return;
      } catch {
        // A malformed recording should fall back to speech instead of breaking reading.
      }
    }
    void speakCurrentPage();
  };

  const replayNarration = () => {
    if (currentPage.audio && !audioStatus.error && loadedAudio.current === currentPage.audio) {
      void player.seekTo(0).then(() => player.play()).catch(() => { void speakCurrentPage(); });
      return;
    }
    void speakCurrentPage();
  };

  const changeNarratorVoice = () => {
    if (englishVoices.length < 2) return;
    const currentIndex = englishVoices.findIndex((voice) => voice.identifier === selectedVoiceId);
    const nextVoice = englishVoices[(currentIndex + 1) % englishVoices.length];
    void Speech.stop().catch(() => undefined);
    setIsSpeaking(false);
    setSelectedVoiceId(nextVoice.identifier);
  };

  const selectedVoice = englishVoices.find((voice) => voice.identifier === selectedVoiceId);

  const goToPage = (nextPage: number) => {
    const bounded = Math.max(1, Math.min(pages.length, nextPage));
    savePage(story.id, bounded);
    player.pause();
    void Speech.stop().catch(() => undefined);
    setIsSpeaking(false);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backArrow}>‹</Text>
        </Pressable>
        <View style={styles.titleGroup}>
          <Text numberOfLines={1} style={styles.title}>{story.title}</Text>
          <Text style={styles.subtitle}>A story to read together · scroll to read</Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.audioControls}>
        <Pressable accessibilityRole="button" accessibilityLabel={isSpeaking || audioStatus.playing ? 'Stop narration' : 'Read this page aloud'} onPress={toggleNarration} style={styles.playButton}>
          <Text style={styles.playIcon}>{isSpeaking || audioStatus.playing ? 'Ⅱ' : '▶'}</Text>
        </Pressable>
        <View style={styles.audioCopy}>
          <Text style={styles.audioTitle}>{isSpeaking || audioStatus.playing ? 'Reading aloud' : 'Listen to this page'}</Text>
          <Text style={styles.audioSubtitle}>{currentPage.audio && !audioStatus.error ? 'Story narration' : 'Device voice · works offline if installed'}</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Read this page again" onPress={replayNarration} style={styles.replayButton}>
          <Text style={styles.replayText}>↺</Text>
        </Pressable>
        <View style={styles.speedControl}>
          <Pressable accessibilityRole="button" accessibilityLabel="Slow down narration" disabled={speechRate <= 0.7} onPress={() => setSpeechRate((rate) => Math.max(0.7, Math.round((rate - 0.1) * 10) / 10))} style={styles.speedButton}><Text style={styles.speedSymbol}>−</Text></Pressable>
          <Text style={styles.speedLabel}>{speechRate.toFixed(1)}×</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Speed up narration" disabled={speechRate >= 1.2} onPress={() => setSpeechRate((rate) => Math.min(1.2, Math.round((rate + 0.1) * 10) / 10))} style={styles.speedButton}><Text style={styles.speedSymbol}>+</Text></Pressable>
        </View>
      </View>
      {!currentPage.audio && (
        <Pressable accessibilityRole="button" accessibilityLabel={englishVoices.length > 1 ? `Change narrator voice. Current voice: ${selectedVoice?.name ?? 'device voice'}` : 'Narrator voice provided by device'} onPress={changeNarratorVoice} disabled={englishVoices.length < 2} style={styles.voicePicker}>
          <Text style={styles.voiceIcon}>✦</Text>
          <Text style={styles.voiceLabel}>GENTLE STORYTELLER</Text>
          <Text numberOfLines={1} style={styles.voiceName}>{selectedVoice?.name ?? 'Device English voice'}</Text>
          {englishVoices.length > 1 && <Text style={styles.voiceChange}>CHANGE  ↻</Text>}
        </Pressable>
      )}
      {narrationError && <Text accessibilityRole="alert" style={styles.audioError}>Narration is unavailable. Check the device’s speech settings.</Text>}

      <View style={styles.progressWrap}>
        <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${(pageNumber / pages.length) * 100}%` }]} /></View>
        <Text style={styles.progressLabel}>{pageNumber} of {pages.length}</Text>
        <View style={styles.textSizeControl}>
          <Pressable accessibilityRole="button" accessibilityLabel="Make story text smaller" disabled={textSize <= 18} onPress={() => setTextSize((size) => Math.max(18, size - 1))} style={styles.textSizeButton}><Text style={styles.smallerText}>A−</Text></Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Make story text larger" disabled={textSize >= 30} onPress={() => setTextSize((size) => Math.min(30, size + 1))} style={styles.textSizeButton}><Text style={styles.largerText}>A+</Text></Pressable>
        </View>
      </View>

      <View style={styles.pageWrap}>
        <PageView page={currentPage} title={story.title} textSize={textSize} />
      </View>

      <View style={styles.footer}>
        <Pressable accessibilityRole="button" accessibilityLabel="Previous page" disabled={pageNumber === 1} onPress={() => goToPage(pageNumber - 1)} style={[styles.arrowButton, pageNumber === 1 && styles.disabled]}>
          <Text style={styles.arrowText}>‹</Text>
        </Pressable>
        <PrimaryButton label={pageNumber === pages.length ? 'Read again ↺' : 'Next page  →'} onPress={() => goToPage(pageNumber === pages.length ? 1 : pageNumber + 1)} style={styles.nextButton} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { minHeight: 68, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: { height: 46, width: 46, borderRadius: 16, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.line },
  backArrow: { fontSize: 38, color: colors.ink, lineHeight: 42, marginTop: -5 },
  titleGroup: { flex: 1 },
  title: { color: colors.ink, fontSize: 16, fontWeight: '800' },
  subtitle: { color: colors.muted, fontSize: 12, marginTop: 3 },
  headerSpacer: { width: 46 },
  audioControls: { marginHorizontal: 18, marginBottom: 12, minHeight: 64, paddingHorizontal: 10, paddingVertical: 8, borderRadius: 18, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, flexDirection: 'row', alignItems: 'center', gap: 9 },
  voicePicker: { minHeight: 35, marginHorizontal: 20, marginTop: -6, marginBottom: 7, borderRadius: 11, backgroundColor: colors.paleGreen, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 6 },
  voiceIcon: { color: colors.green, fontSize: 12 },
  voiceLabel: { color: colors.deepGreen, fontSize: 8, fontWeight: '900', letterSpacing: 0.5 },
  voiceName: { flex: 1, color: colors.muted, fontSize: 9 },
  voiceChange: { color: colors.green, fontSize: 8, fontWeight: '900', letterSpacing: 0.3 },
  playButton: { width: 42, height: 42, borderRadius: 14, backgroundColor: colors.deepGreen, alignItems: 'center', justifyContent: 'center' },
  playIcon: { color: colors.white, fontSize: 17, fontWeight: '900' },
  audioCopy: { flex: 1 },
  audioTitle: { color: colors.ink, fontSize: 12, fontWeight: '800' },
  audioSubtitle: { color: colors.muted, fontSize: 9, marginTop: 3 },
  replayButton: { width: 34, height: 38, alignItems: 'center', justifyContent: 'center' },
  replayText: { color: colors.deepGreen, fontSize: 24, fontWeight: '700' },
  speedControl: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  speedButton: { width: 24, height: 30, alignItems: 'center', justifyContent: 'center' },
  speedSymbol: { color: colors.deepGreen, fontSize: 19, fontWeight: '700' },
  speedLabel: { color: colors.muted, fontSize: 9, fontWeight: '800', minWidth: 25, textAlign: 'center' },
  audioError: { color: colors.terracotta, fontSize: 11, textAlign: 'center', marginTop: -7, marginBottom: 8, paddingHorizontal: 16 },
  progressWrap: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 18, paddingTop: 8, paddingBottom: 12 },
  progressTrack: { flex: 1, height: 6, borderRadius: 8, backgroundColor: '#EADCCB', overflow: 'hidden' },
  progressFill: { height: 6, borderRadius: 8, backgroundColor: colors.terracotta },
  progressLabel: { color: colors.muted, fontSize: 12, fontWeight: '700', minWidth: 40, textAlign: 'right' },
  textSizeControl: { flexDirection: 'row', gap: 6, marginLeft: 2 },
  textSizeButton: { width: 36, height: 32, borderRadius: 10, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center' },
  smallerText: { color: colors.deepGreen, fontSize: 12, fontWeight: '800' },
  largerText: { color: colors.deepGreen, fontSize: 15, fontWeight: '800' },
  pageWrap: { flex: 1, paddingHorizontal: 16, paddingBottom: 12 },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 18, paddingTop: 4 },
  arrowButton: { width: 54, height: 54, borderRadius: 18, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.line },
  arrowText: { color: colors.ink, fontSize: 34, lineHeight: 38, marginTop: -4 },
  disabled: { opacity: 0.35 },
  nextButton: { flex: 1 },
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 18, padding: 28 },
  missingEmoji: { fontSize: 62 },
  missingTitle: { fontSize: 24, color: colors.ink, fontWeight: '800' },
});

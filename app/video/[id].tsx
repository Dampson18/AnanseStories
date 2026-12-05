import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { getStory, stories } from '../../src/data/stories';
import { colors } from '../../src/theme/colors';
import { PrimaryButton } from '../../src/components/PrimaryButton';

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

export async function generateStaticParams(): Promise<{ id: string }[]> {
  return stories.filter((story) => story.format === 'video').map((story) => ({ id: story.id }));
}

export default function VideoStoryScreen() {
  const { id: routeId } = useLocalSearchParams<{ id: string }>();
  const id = Array.isArray(routeId) ? routeId[0] : routeId;
  const story = id ? getStory(id) : undefined;
  const [videoError, setVideoError] = useState(false);
  const videoId = story?.format === 'video' && story.youtubeVideoId && YOUTUBE_ID_PATTERN.test(story.youtubeVideoId)
    ? story.youtubeVideoId
    : undefined;

  if (!story || story.format !== 'video') {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.centered}>
          <Text style={styles.placeholderIcon}>📚</Text>
          <Text style={styles.title}>Video story not found</Text>
          <PrimaryButton label="Back to stories" onPress={() => router.replace('/')} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back to stories" onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backArrow}>‹</Text>
        </Pressable>
        <View style={styles.headerText}>
          <Text numberOfLines={1} style={styles.title}>{story.title}</Text>
          <Text style={styles.subtitle}>VIDEO STORY  ·  AGES {story.ageRange}</Text>
        </View>
        <Text style={styles.videoMark}>▶</Text>
      </View>

      <View style={styles.playerFrame}>
        {videoId && !videoError ? (
          <WebView
            accessibilityLabel={`YouTube video: ${story.title}`}
            source={{ uri: `https://www.youtube-nocookie.com/embed/${videoId}?playsinline=1&rel=0` }}
            originWhitelist={['https://www.youtube-nocookie.com']}
            javaScriptEnabled
            domStorageEnabled
            allowsFullscreenVideo
            allowsInlineMediaPlayback
            mediaPlaybackRequiresUserAction
            setSupportMultipleWindows={false}
            onError={() => setVideoError(true)}
            style={styles.webView}
          />
        ) : (
          <View style={styles.placeholder}>
            <View style={[styles.placeholderSun, { backgroundColor: story.accent }]} />
            <Text style={styles.placeholderIcon}>{story.illustration}</Text>
            <View style={styles.playCircle}><Text style={styles.playTriangle}>▶</Text></View>
            <Text style={styles.comingLabel}>{videoError ? 'VIDEO UNAVAILABLE' : 'COMING SOON'}</Text>
          </View>
        )}
      </View>

      <View style={styles.details}>
        <View style={styles.tagsRow}>
          <Text style={styles.tag}>{story.category}</Text>
          <Text style={styles.duration}>{story.duration ?? 'YouTube video'}</Text>
        </View>
        <Text style={styles.storyTitle}>{story.title}</Text>
        <Text style={styles.description}>{story.blurb}</Text>
        {videoId ? (
          <Text style={styles.note}>Video streams from YouTube and needs an internet connection. Reading stories remains available offline.</Text>
        ) : (
          <View style={styles.notice}>
            <Text style={styles.noticeIcon}>🌿</Text>
            <Text style={styles.noticeText}>We’re preparing this story for watching. You can replace its YouTube video ID in the story catalog when the video is ready.</Text>
          </View>
        )}
        <PrimaryButton label="Browse more stories" variant="outline" onPress={() => router.replace('/')} style={styles.browseButton} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { minHeight: 68, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: { height: 44, width: 44, borderRadius: 15, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.line },
  backArrow: { fontSize: 36, color: colors.ink, lineHeight: 40, marginTop: -5 },
  headerText: { flex: 1 },
  title: { color: colors.ink, fontSize: 17, fontWeight: '800' },
  subtitle: { color: colors.terracotta, fontSize: 9, marginTop: 4, fontWeight: '900', letterSpacing: 1 },
  videoMark: { color: colors.terracotta, fontSize: 18 },
  playerFrame: { width: '100%', aspectRatio: 16 / 9, backgroundColor: '#211D1A', overflow: 'hidden' },
  webView: { flex: 1, backgroundColor: '#211D1A' },
  placeholder: { flex: 1, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: '#335A4A' },
  placeholderSun: { position: 'absolute', width: 230, height: 230, borderRadius: 120, right: -55, top: -90, opacity: 0.88 },
  placeholderIcon: { fontSize: 78, zIndex: 1 },
  playCircle: { position: 'absolute', width: 56, height: 56, borderRadius: 30, backgroundColor: '#FFFFFFE8', alignItems: 'center', justifyContent: 'center' },
  playTriangle: { color: colors.deepGreen, fontSize: 19, marginLeft: 3 },
  comingLabel: { position: 'absolute', bottom: 16, left: 18, color: colors.white, fontSize: 9, fontWeight: '900', letterSpacing: 1.5 },
  details: { flex: 1, paddingHorizontal: 22, paddingTop: 22, paddingBottom: 16 },
  tagsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tag: { color: colors.green, fontSize: 10, fontWeight: '900', letterSpacing: 0.8, textTransform: 'uppercase' },
  duration: { color: colors.muted, fontSize: 11, fontWeight: '700' },
  storyTitle: { color: colors.ink, fontSize: 26, lineHeight: 31, fontWeight: '900', marginTop: 12 },
  description: { color: colors.muted, fontSize: 15, lineHeight: 23, marginTop: 8 },
  note: { color: colors.muted, fontSize: 11, lineHeight: 17, marginTop: 16 },
  notice: { marginTop: 18, padding: 14, borderRadius: 16, backgroundColor: colors.paleGreen, flexDirection: 'row', gap: 10 },
  noticeIcon: { fontSize: 20 },
  noticeText: { flex: 1, color: colors.deepGreen, fontSize: 12, lineHeight: 18, fontWeight: '600' },
  browseButton: { marginTop: 'auto' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16, padding: 24 },
});

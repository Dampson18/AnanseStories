import { Pressable, StyleSheet, Text, View } from 'react-native';
import { StoryMeta } from '../types/story';
import { colors } from '../theme/colors';

type Props = {
  story: StoryMeta;
  onPress: (id: string) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  lastPage?: number;
};

export function StoryCard({ story, onPress, isFavorite, onToggleFavorite, lastPage = 0 }: Props) {
  return (
    <View style={styles.card}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Read ${story.title}, ${story.pageCount} pages`} style={({ pressed }) => [styles.openStory, pressed && styles.pressed]} onPress={() => onPress(story.id)} android_ripple={{ color: '#00000012' }}>
        <View style={[styles.cover, { backgroundColor: story.accent }]}>
          <View style={styles.coverSun} />
          <Text style={styles.coverEmoji}>{story.illustration}</Text>
          <Text style={styles.coverBrand}>ANANSE STORIES</Text>
          {story.format === 'video' && <View style={styles.videoBadge}><Text style={styles.videoBadgeText}>▶ VIDEO</Text></View>}
        </View>
        <View style={styles.info}>
          <Text style={styles.category}>{story.category}</Text>
          <Text style={styles.title} numberOfLines={2}>{story.title}</Text>
          <Text style={styles.blurb} numberOfLines={2}>{story.blurb}</Text>
          {story.moral ? <Text style={styles.moral} numberOfLines={2}>Lesson: {story.moral}</Text> : null}
          <Text style={styles.meta}>{story.format === 'video' ? story.duration ?? 'Video story' : `${story.pageCount} pages`}  ·  Ages {story.ageRange}</Text>
          {lastPage > 0 && <Text style={styles.progress}>Continue · page {lastPage}</Text>}
        </View>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={isFavorite ? `Remove ${story.title} from favourites` : `Add ${story.title} to favourites`} accessibilityState={{ selected: isFavorite }} onPress={() => onToggleFavorite(story.id)} hitSlop={8} style={styles.favorite}>
        <Text style={[styles.heart, isFavorite && styles.heartActive]}>{isFavorite ? '♥' : '♡'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: colors.white, borderRadius: 21, overflow: 'hidden', marginBottom: 14, borderWidth: 1, borderColor: colors.line },
  openStory: { overflow: 'hidden' },
  pressed: { opacity: 0.9 },
  cover: { height: 145, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  coverSun: { position: 'absolute', width: 70, height: 70, borderRadius: 40, right: 13, top: 12, backgroundColor: '#F5D58B88' },
  coverEmoji: { fontSize: 68, marginTop: 4 },
  coverBrand: { position: 'absolute', left: 12, bottom: 10, color: '#FFFFFFD9', fontSize: 8, fontWeight: '900', letterSpacing: 1.4 },
  videoBadge: { position: 'absolute', top: 10, left: 10, paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8, backgroundColor: '#30261FD9' },
  videoBadgeText: { color: colors.white, fontSize: 8, letterSpacing: 0.5, fontWeight: '900' },
  info: { paddingHorizontal: 12, paddingTop: 12, paddingBottom: 14 },
  category: { color: colors.terracotta, textTransform: 'uppercase', fontSize: 9, letterSpacing: 0.9, fontWeight: '900', marginBottom: 5 },
  title: { minHeight: 42, fontSize: 15, lineHeight: 20, fontWeight: '800', color: colors.ink },
  blurb: { minHeight: 30, color: colors.muted, fontSize: 10, lineHeight: 15, marginTop: 4 },
  moral: { marginTop: 6, color: colors.deepGreen, fontSize: 9, lineHeight: 14, fontWeight: '700' },
  meta: { marginTop: 7, fontSize: 10, color: colors.muted, fontWeight: '600' },
  progress: { marginTop: 7, color: colors.green, fontSize: 10, fontWeight: '800' },
  favorite: { position: 'absolute', top: 9, right: 9, width: 34, height: 34, borderRadius: 12, backgroundColor: '#FFFFFFE8', alignItems: 'center', justifyContent: 'center' },
  heart: { fontSize: 22, color: colors.ink },
  heartActive: { color: colors.terracotta },
});
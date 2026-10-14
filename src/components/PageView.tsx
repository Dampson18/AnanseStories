import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import type { StoryPage } from '../types/story';
import { colors } from '../theme/colors';

type Props = { page: StoryPage; title: string; textSize?: number };

export function PageView({ page, title, textSize = 23 }: Props) {
  const { height } = useWindowDimensions();
  const artHeight = Math.max(180, Math.min(310, height * 0.32));

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.pageContent} showsVerticalScrollIndicator={false} nestedScrollEnabled>
      <View style={[styles.art, { height: artHeight }]} accessibilityLabel={`${title} illustration`}>
        <View style={styles.sun} />
        <Text style={styles.emoji}>{page.illustration}</Text>
        <View style={styles.ground} />
        <Text style={styles.artCaption}>A GHANAIAN FOLKTALE</Text>
      </View>
      <View style={styles.copy}>
        <Text style={styles.pageLabel}>CHAPTER PAGE {String(page.pageNumber).padStart(2, '0')}</Text>
        <Text accessibilityRole="text" style={[styles.storyText, { fontSize: textSize, lineHeight: Math.round(textSize * 1.48) }]}>{page.text}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, borderRadius: 28, backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line },
  pageContent: { padding: 16, flexGrow: 1 },
  art: { minHeight: 180, maxHeight: 310, borderRadius: 22, backgroundColor: '#F6E2C4', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  sun: { position: 'absolute', width: 112, height: 112, borderRadius: 56, top: 24, right: 24, backgroundColor: '#F4C76B' },
  emoji: { fontSize: 100, zIndex: 1 },
  ground: { position: 'absolute', bottom: -36, width: '125%', height: 95, borderRadius: 80, backgroundColor: '#799268' },
  artCaption: { position: 'absolute', left: 16, top: 17, color: '#705441', fontSize: 10, fontWeight: '900', letterSpacing: 1.2 },
  copy: { paddingHorizontal: 8, paddingTop: 22, paddingBottom: 18, minHeight: 160, justifyContent: 'center' },
  pageLabel: { color: colors.terracotta, fontSize: 11, fontWeight: '900', letterSpacing: 1.4, marginBottom: 12 },
  storyText: { color: colors.ink, fontSize: 23, lineHeight: 34, fontWeight: '600' },
});

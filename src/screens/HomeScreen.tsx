import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { stories } from '../data/stories';
import { StoryCard } from '../components/StoryCard';
import { useFavorites } from '../hooks/useFavorites';
import { useReadingProgress } from '../hooks/useReadingProgress';
import { colors } from '../theme/colors';

export function HomeScreen() {
  const [filter, setFilter] = useState<string>('All stories');
  const [searchText, setSearchText] = useState('');
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const { progress } = useReadingProgress();
  const filterMenu = useMemo(() => ['All stories', ...new Set(stories.map((story) => story.category)), 'Favourites'], []);
  const visibleStories = useMemo(() => stories.filter((story) => {
    const matchesFilter = filter === 'Favourites' ? favorites.includes(story.id) : filter === 'All stories' || story.category === filter;
    const normalizedSearch = searchText.trim().toLocaleLowerCase();
    const matchesSearch = !normalizedSearch || `${story.title} ${story.blurb} ${story.category}`.toLocaleLowerCase().includes(normalizedSearch);
    return matchesFilter && matchesSearch;
  }), [favorites, filter, searchText]);
  const continueStory = stories.find((story) => (progress[story.id] ?? 0) > 1);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={visibleStories}
        key={filter}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columns}
        renderItem={({ item }) => (
          <StoryCard
            story={item}
            onPress={(id) => router.push({ pathname: item.format === 'video' ? '/video/[id]' : '/story/[id]', params: { id } })}
            isFavorite={isFavorite(item.id)}
            onToggleFavorite={toggleFavorite}
            lastPage={progress[item.id]}
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={(
          <>
            <View style={styles.topRow}>
              <View style={styles.brandMark}><Text style={styles.brandEmoji}>🕷️</Text></View>
              <View style={styles.brandText}><Text style={styles.brandName}>Ananse Stories</Text><Text style={styles.brandCaption}>A little magic from Ghana</Text></View>
              <Pressable accessibilityRole="button" accessibilityLabel="Open grown-up settings" onPress={() => router.push('/settings')} style={styles.settingsButton}><Text style={styles.settingsEmoji}>☼</Text></Pressable>
            </View>
            <View style={styles.hero}>
              <View style={styles.heroCopy}>
                <Text style={styles.eyebrow}>STORIES TO GROW WITH</Text>
                <Text style={styles.heroTitle}>Once upon{ '\n' }a time...</Text>
                <Text style={styles.heroSubtitle}>Big adventures. Little readers.</Text>
              </View>
              <View style={styles.heroArt}><Text style={styles.heroSun}>☀</Text><Text style={styles.heroSpider}>🕷️</Text><Text style={styles.heroLeaf}>✦</Text></View>
              <View style={styles.offlinePill}><Text style={styles.offlineDot}>●</Text><Text style={styles.offlineText}>READY OFFLINE</Text></View>
            </View>
            <View style={styles.searchBox}>
              <Text style={styles.searchIcon}>⌕</Text>
              <TextInput
                accessibilityLabel="Search stories"
                placeholder="Find a story or character"
                placeholderTextColor="#9A8E82"
                value={searchText}
                onChangeText={setSearchText}
                returnKeyType="search"
                style={styles.searchInput}
              />
              {searchText.length > 0 && <Pressable accessibilityRole="button" accessibilityLabel="Clear story search" onPress={() => setSearchText('')}><Text style={styles.clearSearch}>×</Text></Pressable>}
            </View>
            {continueStory && filter === 'All stories' && !searchText && (
              <Pressable accessibilityRole="button" accessibilityLabel={`Continue reading ${continueStory.title} from page ${progress[continueStory.id]}`} onPress={() => router.push({ pathname: '/story/[id]', params: { id: continueStory.id } })} style={styles.continueCard}>
                <View style={styles.continueIcon}><Text style={styles.continueEmoji}>{continueStory.illustration}</Text></View>
                <View style={styles.continueCopy}><Text style={styles.continueEyebrow}>PICK UP WHERE YOU LEFT OFF</Text><Text numberOfLines={1} style={styles.continueTitle}>{continueStory.title}</Text><Text style={styles.continueMeta}>Page {progress[continueStory.id]} of {continueStory.pageCount}</Text></View>
                <Text style={styles.continueArrow}>→</Text>
              </Pressable>
            )}
            <View style={styles.sectionRow}>
              <View><Text style={styles.sectionTitle}>{filter === 'Favourites' ? 'Your favourites' : 'Choose a story'}</Text><Text style={styles.sectionCaption}>Made for curious minds, ages 4–9</Text></View>
              <Text style={styles.count}>{visibleStories.length} {visibleStories.length === 1 ? 'TALE' : 'TALES'}</Text>
            </View>
            <FlatList
              horizontal
              data={filterMenu}
              keyExtractor={(item) => item}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filters}
              renderItem={({ item }) => {
                const selected = item === filter;
                return <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={() => setFilter(item)} style={[styles.filterPill, selected && styles.filterSelected]}><Text style={[styles.filterText, selected && styles.filterTextSelected]}>{item === 'Favourites' ? '♡  Favourites' : item}</Text></Pressable>;
              }}
            />
          </>
        )}
        ListEmptyComponent={(
          <View style={styles.empty}><Text style={styles.emptyEmoji}>{filter === 'Favourites' ? '♡' : '⌕'}</Text><Text style={styles.emptyTitle}>{filter === 'Favourites' ? 'No favourites just yet' : 'No matching stories'}</Text><Text style={styles.emptyText}>{filter === 'Favourites' ? 'Tap the heart on a story to keep it close.' : 'Try another title, character, or category.'}</Text></View>
        )}
        ListFooterComponent={<Text style={styles.footer}>A STORY FROM GHANA, TO YOUR HOME  ✦</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  list: { paddingHorizontal: 18, paddingBottom: 28 },
  topRow: { flexDirection: 'row', alignItems: 'center', paddingTop: 8, paddingBottom: 17 },
  brandMark: { width: 42, height: 42, borderRadius: 15, backgroundColor: colors.deepGreen, alignItems: 'center', justifyContent: 'center' },
  brandEmoji: { fontSize: 22 },
  brandText: { flex: 1, marginLeft: 10 },
  brandName: { color: colors.ink, fontSize: 17, fontWeight: '900' },
  brandCaption: { color: colors.muted, fontSize: 10, marginTop: 2 },
  settingsButton: { width: 42, height: 42, borderRadius: 15, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center' },
  settingsEmoji: { fontSize: 25, color: colors.deepGreen, fontWeight: '700' },
  hero: { minHeight: 178, borderRadius: 24, backgroundColor: colors.deepGreen, overflow: 'hidden', padding: 19, flexDirection: 'row', alignItems: 'center' },
  heroCopy: { flex: 1, zIndex: 1 },
  eyebrow: { color: '#D9C59A', fontSize: 9, letterSpacing: 1.5, fontWeight: '900' },
  heroTitle: { color: colors.white, fontSize: 28, lineHeight: 30, fontWeight: '900', marginTop: 9 },
  heroSubtitle: { color: '#E2E8D8', fontSize: 11, marginTop: 7 },
  heroArt: { width: 112, height: 128, justifyContent: 'center', alignItems: 'center' },
  heroSun: { position: 'absolute', top: 0, right: 8, fontSize: 52, color: '#F2C674' },
  heroSpider: { fontSize: 72, marginTop: 15 },
  heroLeaf: { position: 'absolute', color: '#D9C59A', fontSize: 24, bottom: 2, left: 8 },
  offlinePill: { position: 'absolute', bottom: 12, left: 18, backgroundColor: '#FFFFFF1C', borderRadius: 9, paddingHorizontal: 9, paddingVertical: 5, flexDirection: 'row', alignItems: 'center', gap: 5 },
  offlineDot: { color: '#B8D28E', fontSize: 8 },
  offlineText: { color: '#E9F0E3', fontSize: 8, fontWeight: '900', letterSpacing: 0.9 },
  searchBox: { minHeight: 48, marginTop: 14, borderRadius: 15, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 },
  searchIcon: { color: colors.deepGreen, fontSize: 27, lineHeight: 30, marginRight: 8 },
  searchInput: { flex: 1, minHeight: 46, color: colors.ink, fontSize: 13 },
  clearSearch: { color: colors.muted, fontSize: 25, paddingHorizontal: 3 },
  continueCard: { minHeight: 78, marginTop: 12, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 18, backgroundColor: '#F4E7D4', flexDirection: 'row', alignItems: 'center', gap: 11 },
  continueIcon: { width: 48, height: 48, borderRadius: 15, backgroundColor: '#FFFFFFB8', alignItems: 'center', justifyContent: 'center' },
  continueEmoji: { fontSize: 26 },
  continueCopy: { flex: 1 },
  continueEyebrow: { color: colors.terracotta, fontSize: 8, letterSpacing: 0.8, fontWeight: '900' },
  continueTitle: { color: colors.ink, fontSize: 12, fontWeight: '800', marginTop: 3 },
  continueMeta: { color: colors.muted, fontSize: 10, marginTop: 3 },
  continueArrow: { color: colors.deepGreen, fontSize: 23, fontWeight: '700', paddingHorizontal: 5 },
  sectionRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 24, marginBottom: 12 },
  sectionTitle: { color: colors.ink, fontSize: 21, fontWeight: '900' },
  sectionCaption: { color: colors.muted, fontSize: 11, marginTop: 3 },
  count: { color: colors.terracotta, fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  filters: { gap: 8, paddingBottom: 15 },
  filterPill: { paddingHorizontal: 13, minHeight: 34, justifyContent: 'center', borderRadius: 12, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.white },
  filterSelected: { backgroundColor: colors.terracotta, borderColor: colors.terracotta },
  filterText: { color: colors.muted, fontSize: 11, fontWeight: '700' },
  filterTextSelected: { color: colors.white },
  columns: { gap: 12 },
  empty: { minHeight: 230, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white, borderRadius: 21, borderColor: colors.line, borderWidth: 1, padding: 20 },
  emptyEmoji: { fontSize: 36, color: colors.terracotta },
  emptyTitle: { color: colors.ink, fontSize: 17, fontWeight: '800', marginTop: 10 },
  emptyText: { color: colors.muted, fontSize: 12, marginTop: 6 },
  footer: { textAlign: 'center', color: '#A39586', fontSize: 9, letterSpacing: 1.2, fontWeight: '800', paddingTop: 6, paddingBottom: 12 },
});
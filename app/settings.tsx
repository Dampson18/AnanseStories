import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../src/theme/colors';

export default function SettingsScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <Pressable accessibilityRole="button" accessibilityLabel="Back to stories" onPress={() => router.back()} style={styles.back}><Text style={styles.backText}>‹</Text></Pressable>
          <Text style={styles.topLabel}>FOR GROWN-UPS</Text>
          <View style={styles.backSpacer} />
        </View>
        <Text style={styles.heading}>Little things{ '\n' }to know</Text>
        <Text style={styles.intro}>A few notes for the grown-ups sharing story time.</Text>

        <View style={styles.card}>
          <Text style={styles.icon}>📴</Text>
          <View style={styles.cardCopy}><Text style={styles.cardTitle}>Ready for offline</Text><Text style={styles.cardBody}>Every story in your library is stored on this device. No data connection is needed to read.</Text></View>
        </View>
        <View style={styles.card}>
          <Text style={styles.icon}>💛</Text>
          <View style={styles.cardCopy}><Text style={styles.cardTitle}>Made for little readers</Text><Text style={styles.cardBody}>Gentle retellings for ages 4–9. Read aloud together, or let children explore at their own pace.</Text></View>
        </View>
        <View style={styles.card}>
          <Text style={styles.icon}>🌍</Text>
          <View style={styles.cardCopy}><Text style={styles.cardTitle}>Rooted in Ghana</Text><Text style={styles.cardBody}>Stories inspired by Ghanaian oral traditions, retold in simple English. More local languages are planned.</Text></View>
        </View>
        <View style={styles.card}>
          <Text style={styles.icon}>🔎</Text>
          <View style={styles.cardCopy}><Text style={styles.cardTitle}>Made for reading together</Text><Text style={styles.cardBody}>Scroll to see a whole page, adjust text size with A− and A+, or listen with the reader controls. Add a favourite with the heart on any story.</Text></View>
        </View>

        <View style={styles.languageCard}>
          <Text style={styles.languageLabel}>STORY LANGUAGE</Text>
          <View style={styles.languagePill}><Text style={styles.check}>✓</Text><Text style={styles.languageName}>English</Text><Text style={styles.available}>Available now</Text></View>
          <Text style={styles.coming}>Twi · Ga · Ewe  —  coming in future updates</Text>
        </View>
        <Text style={styles.footer}>ANANSE STORIES  ·  VERSION 1.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 22, paddingBottom: 36 },
  topRow: { height: 58, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { width: 42, height: 42, borderRadius: 14, backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center' },
  backText: { fontSize: 32, lineHeight: 36, color: colors.ink, marginTop: -4 },
  topLabel: { fontSize: 10, fontWeight: '900', letterSpacing: 1.5, color: colors.muted },
  backSpacer: { width: 42 },
  heading: { color: colors.ink, fontSize: 36, lineHeight: 40, fontWeight: '900', marginTop: 20 },
  intro: { color: colors.muted, fontSize: 15, lineHeight: 23, marginTop: 10, marginBottom: 24 },
  card: { flexDirection: 'row', backgroundColor: colors.white, borderRadius: 20, padding: 18, marginBottom: 12, gap: 14, borderWidth: 1, borderColor: colors.line },
  icon: { fontSize: 26 },
  cardCopy: { flex: 1 },
  cardTitle: { color: colors.ink, fontSize: 15, fontWeight: '800', marginBottom: 5 },
  cardBody: { color: colors.muted, fontSize: 13, lineHeight: 20 },
  languageCard: { backgroundColor: colors.paleGreen, borderRadius: 20, padding: 18, marginTop: 8 },
  languageLabel: { color: colors.deepGreen, fontSize: 10, fontWeight: '900', letterSpacing: 1.2, marginBottom: 14 },
  languagePill: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: 13, padding: 13 },
  check: { color: colors.green, fontSize: 17, fontWeight: '900', marginRight: 9 },
  languageName: { color: colors.ink, fontWeight: '800', fontSize: 14, flex: 1 },
  available: { color: colors.green, fontSize: 11, fontWeight: '700' },
  coming: { color: colors.deepGreen, fontSize: 12, marginTop: 13 },
  footer: { textAlign: 'center', color: '#A39586', fontSize: 10, fontWeight: '800', letterSpacing: 1.2, marginTop: 28 },
});

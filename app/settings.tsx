import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../src/theme/colors';
import { useAppState } from '../src/context/AppStateContext';
import { PrimaryButton } from '../src/components/PrimaryButton';

export default function SettingsScreen() {
  const { profile, signOut } = useAppState();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <Pressable accessibilityRole="button" accessibilityLabel="Back to stories" onPress={() => router.replace('/')} style={styles.back}><Text style={styles.backText}>‹</Text></Pressable>
          <Text style={styles.topLabel}>FOR GROWN-UPS</Text>
          <View style={styles.backSpacer} />
        </View>
        <Text style={styles.heading}>Little things{ '\n' }to know</Text>
        <Text style={styles.intro}>A few notes for the grown-ups sharing story time.</Text>

        <View style={styles.accountCard}>
          <View style={styles.accountIcon}><Text style={styles.accountEmoji}>{profile ? '👋🏿' : '📚'}</Text></View>
          <View style={styles.accountCopy}>
            <Text style={styles.cardTitle}>{profile ? `Hello, ${profile.displayName}` : 'Reading progress is optional'}</Text>
            <Text style={styles.cardBody}>{profile ? 'Your reading place is saved on this device.' : 'Browse and read everything without signing in. A profile enables saved reading progress.'}</Text>
          </View>
        </View>
        {profile ? (
          <Pressable accessibilityRole="button" onPress={() => { void signOut(); }} style={styles.accountAction}><Text style={styles.accountActionText}>Sign out and clear saved progress</Text></Pressable>
        ) : (
          <PrimaryButton label="Create a local profile  →" onPress={() => router.push('/sign-in')} style={styles.accountButton} />
        )}

        <Pressable accessibilityRole="button" onPress={() => router.push('/support')} style={styles.supportCard}>
          <Text style={styles.supportIcon}>💛</Text>
          <View style={styles.cardCopy}><Text style={styles.supportTitle}>Support the stories</Text><Text style={styles.supportBody}>Optional donations help keep every story free.</Text></View>
          <Text style={styles.supportArrow}>→</Text>
        </Pressable>

        <Pressable accessibilityRole="button" onPress={() => router.push('/privacy')} style={styles.privacyLink}>
          <Text style={styles.privacyIcon}>🔒</Text>
          <Text style={styles.privacyText}>Beta privacy notice</Text>
          <Text style={styles.supportArrow}>→</Text>
        </Pressable>

        <View style={styles.card}>
          <Text style={styles.icon}>📴</Text>
          <View style={styles.cardCopy}><Text style={styles.cardTitle}>Ready for offline</Text><Text style={styles.cardBody}>Every story in your library is stored on this device. No data connection is needed to read.</Text></View>
        </View>
        <View style={styles.card}>
          <Text style={styles.icon}>💛</Text>
          <View style={styles.cardCopy}><Text style={styles.cardTitle}>Made for little readers</Text><Text style={styles.cardBody}>Gentle stories for ages 4–9. Read aloud together, or let children explore at their own pace. No premium features or paywalls.</Text></View>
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
  accountCard: { flexDirection: 'row', backgroundColor: colors.paleGreen, borderRadius: 20, padding: 16, gap: 12, alignItems: 'center' },
  accountIcon: { width: 46, height: 46, borderRadius: 15, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  accountEmoji: { fontSize: 24 },
  accountCopy: { flex: 1 },
  accountButton: { marginTop: 10 },
  accountAction: { paddingVertical: 12, alignSelf: 'flex-start' },
  accountActionText: { color: colors.terracotta, fontSize: 12, fontWeight: '800' },
  supportCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F4E7D4', borderRadius: 18, padding: 15, marginTop: 14, marginBottom: 14, gap: 12 },
  supportIcon: { fontSize: 25 },
  supportTitle: { color: colors.ink, fontSize: 14, fontWeight: '900' },
  supportBody: { color: colors.muted, fontSize: 11, marginTop: 4 },
  supportArrow: { color: colors.deepGreen, fontSize: 22, fontWeight: '800' },
  privacyLink: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 4, marginBottom: 14 },
  privacyIcon: { fontSize: 17 },
  privacyText: { flex: 1, color: colors.deepGreen, fontSize: 12, fontWeight: '800' },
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

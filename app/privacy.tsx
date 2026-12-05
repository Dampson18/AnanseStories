import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../src/theme/colors';

export default function PrivacyScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <Pressable accessibilityRole="button" accessibilityLabel="Back to stories" onPress={() => router.replace('/')} style={styles.back}><Text style={styles.backText}>‹</Text></Pressable>
          <Text style={styles.topLabel}>BETA INFORMATION</Text>
          <View style={styles.spacer} />
        </View>
        <Text style={styles.heading}>Privacy, simply.</Text>
        <Text style={styles.intro}>This is a beta privacy notice for the current version of Ananse Stories.</Text>

        <View style={styles.notice}>
          <Text style={styles.noticeIcon}>📱</Text>
          <View style={styles.noticeCopy}><Text style={styles.noticeTitle}>Your reading data stays on this device</Text><Text style={styles.noticeBody}>This beta has no online accounts or cloud sync. Please use a nickname, not a child&apos;s real name or other personal information.</Text></View>
        </View>

        <Section title="What is saved?" body="Favorites are saved in this browser or on this device. If you create a local reader profile, its nickname and reading page progress are also saved here. These are not sent to an Ananse Stories account server in this beta." />
        <Section title="How can it be removed?" body="Signing out removes the local profile and reading progress. Favorites remain until you remove them in the app or clear this website's stored data in your browser settings." />
        <Section title="Third-party services" body="The app does not currently include advertising or analytics. If a YouTube video ID is added, playing that embedded video connects to YouTube, which may process technical data under its own policies. If a donation link is enabled, the chosen payment provider handles its own page and data." />
        <Section title="Hosting and contact" body="The web hosting provider may process basic connection information to serve this preview. For now, direct questions to the person who shared the beta with you. A public support contact and full privacy policy must be added before broad release." />
        <View style={styles.footerCard}>
          <Text style={styles.footerTitle}>For families</Text>
          <Text style={styles.footerBody}>A grown-up should set up and supervise story time. Do not enter passwords, email addresses, full names, or other identifying details in this beta.</Text>
        </View>
        <Text style={styles.updated}>Beta notice · December 2026</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionBody}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 22, paddingBottom: 36 },
  topRow: { height: 58, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { height: 42, width: 42, borderRadius: 14, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.line },
  backText: { color: colors.ink, fontSize: 34, lineHeight: 38, marginTop: -4 },
  topLabel: { color: colors.muted, fontSize: 9, fontWeight: '900', letterSpacing: 1.1 },
  spacer: { width: 42 },
  heading: { color: colors.ink, fontSize: 34, lineHeight: 39, fontWeight: '900', marginTop: 18 },
  intro: { color: colors.muted, fontSize: 14, lineHeight: 21, marginTop: 8, marginBottom: 18 },
  notice: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 16, borderRadius: 18, backgroundColor: colors.paleGreen, marginBottom: 22 },
  noticeIcon: { fontSize: 25 },
  noticeCopy: { flex: 1 },
  noticeTitle: { color: colors.deepGreen, fontSize: 13, fontWeight: '900' },
  noticeBody: { color: colors.deepGreen, fontSize: 11, lineHeight: 17, marginTop: 5 },
  section: { paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: colors.line },
  sectionTitle: { color: colors.ink, fontSize: 14, fontWeight: '900' },
  sectionBody: { color: colors.muted, fontSize: 12, lineHeight: 19, marginTop: 6 },
  footerCard: { padding: 16, borderRadius: 17, backgroundColor: '#F4E7D4', marginTop: 18 },
  footerTitle: { color: colors.ink, fontSize: 13, fontWeight: '900' },
  footerBody: { color: colors.muted, fontSize: 11, lineHeight: 17, marginTop: 5 },
  updated: { color: colors.muted, textAlign: 'center', fontSize: 10, marginTop: 18 },
});

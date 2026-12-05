import { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Linking from 'expo-linking';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { DONATION_URL } from '../src/config/monetization';
import { colors } from '../src/theme/colors';

export default function SupportScreen() {
  const [opening, setOpening] = useState(false);
  const [parentGateVisible, setParentGateVisible] = useState(false);
  const [gateAnswer, setGateAnswer] = useState('');
  const gateTotal = 8 + 5;

  const openDonationPage = () => {
    if (DONATION_URL.includes('yourhandle')) {
      Alert.alert('Donation link coming soon', 'Add your Ko-fi, Paystack, or other trusted donation-page URL in src/config/monetization.ts before launch.');
      return;
    }
    setGateAnswer('');
    setParentGateVisible(true);
  };

  const confirmParentGate = async () => {
    if (Number(gateAnswer) !== gateTotal) {
      Alert.alert('Please try again', 'A grown-up needs to solve the check to continue.');
      return;
    }
    setParentGateVisible(false);
    setOpening(true);
    try {
      await Linking.openURL(DONATION_URL);
    } catch {
      Alert.alert('Could not open donation page', 'Please try again in a moment.');
    } finally {
      setOpening(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <Pressable accessibilityRole="button" accessibilityLabel="Back to settings" onPress={() => router.replace('/settings')} style={styles.back}><Text style={styles.backText}>‹</Text></Pressable>
          <Text style={styles.topLabel}>KEEP THE STORIES GROWING</Text>
          <View style={styles.spacer} />
        </View>
        <View style={styles.heart}><Text style={styles.heartText}>💛</Text></View>
        <Text style={styles.heading}>Stories are{ '\n' }better shared.</Text>
        <Text style={styles.intro}>Ananse Stories is free for every family. If it has brought a little joy to your home, a voluntary gift helps us keep the library open to all.</Text>

        <View style={styles.impactCard}>
          <Text style={styles.impactEyebrow}>YOUR GIFT HELPS WITH</Text>
          <View style={styles.impactRow}><Text style={styles.impactIcon}>🎨</Text><Text style={styles.impactText}>New illustrations and original stories</Text></View>
          <View style={styles.impactRow}><Text style={styles.impactIcon}>🌍</Text><Text style={styles.impactText}>Twi, Ga, and Ewe translations</Text></View>
          <View style={styles.impactRow}><Text style={styles.impactIcon}>🎙️</Text><Text style={styles.impactText}>Community voices and narration</Text></View>
        </View>
        <View style={styles.promiseCard}>
          <Text style={styles.promiseIcon}>📖</Text>
          <View style={styles.promiseCopy}><Text style={styles.promiseTitle}>No paywalls. No premium tier.</Text><Text style={styles.promiseBody}>Every story and reading feature stays free. Donations are completely optional.</Text></View>
        </View>
        <PrimaryButton disabled={opening} label={opening ? 'Opening…' : 'Support the stories  ↗'} onPress={() => { void openDonationPage(); }} style={styles.donate} />
        <Text style={styles.footer}>Secure donations are handled by your chosen payment provider.</Text>
      </ScrollView>
      <Modal animationType="fade" transparent visible={parentGateVisible} onRequestClose={() => setParentGateVisible(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.gateCard}>
            <Text style={styles.gateEyebrow}>GROWN-UPS ONLY</Text>
            <Text style={styles.gateTitle}>Before you continue</Text>
            <Text style={styles.gateBody}>Please solve this quick check to open the external donation page.</Text>
            <Text style={styles.gateQuestion}>8 + 5 = ?</Text>
            <TextInput
              accessibilityLabel="Answer to parent check"
              keyboardType="number-pad"
              onChangeText={setGateAnswer}
              onSubmitEditing={() => { void confirmParentGate(); }}
              placeholder="Answer"
              returnKeyType="go"
              style={styles.gateInput}
              value={gateAnswer}
            />
            <PrimaryButton label="Continue to donation page" onPress={() => { void confirmParentGate(); }} style={styles.gateSubmit} />
            <Pressable accessibilityRole="button" onPress={() => setParentGateVisible(false)} style={styles.cancelGate}>
              <Text style={styles.cancelGateText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 22, paddingBottom: 36 },
  topRow: { height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { height: 42, width: 42, borderRadius: 14, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.line },
  backText: { color: colors.ink, fontSize: 34, lineHeight: 38, marginTop: -4 },
  topLabel: { color: colors.muted, fontSize: 9, fontWeight: '900', letterSpacing: 1.1 },
  spacer: { width: 42 },
  heart: { width: 76, height: 76, borderRadius: 26, backgroundColor: colors.paleOrange, alignItems: 'center', justifyContent: 'center', marginTop: 22 },
  heartText: { fontSize: 38 },
  heading: { color: colors.ink, fontSize: 36, lineHeight: 40, fontWeight: '900', marginTop: 20 },
  intro: { color: colors.muted, fontSize: 14, lineHeight: 22, marginTop: 12, marginBottom: 22 },
  impactCard: { backgroundColor: colors.white, borderRadius: 20, padding: 18, borderWidth: 1, borderColor: colors.line },
  impactEyebrow: { color: colors.terracotta, fontSize: 9, fontWeight: '900', letterSpacing: 1.2, marginBottom: 12 },
  impactRow: { flexDirection: 'row', alignItems: 'center', gap: 11, marginVertical: 7 },
  impactIcon: { fontSize: 21, width: 28 },
  impactText: { color: colors.ink, fontSize: 13, fontWeight: '600', flex: 1 },
  promiseCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 15, backgroundColor: colors.paleGreen, borderRadius: 17, marginTop: 13 },
  promiseIcon: { fontSize: 27 },
  promiseCopy: { flex: 1 },
  promiseTitle: { color: colors.deepGreen, fontSize: 13, fontWeight: '900' },
  promiseBody: { color: colors.deepGreen, fontSize: 11, lineHeight: 17, marginTop: 4 },
  donate: { marginTop: 22 },
  footer: { color: colors.muted, fontSize: 10, lineHeight: 16, textAlign: 'center', marginTop: 13 },
  modalBackdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 22, backgroundColor: '#211D1ACC' },
  gateCard: { width: '100%', maxWidth: 420, padding: 22, borderRadius: 22, backgroundColor: colors.background },
  gateEyebrow: { color: colors.terracotta, fontSize: 9, fontWeight: '900', letterSpacing: 1.2 },
  gateTitle: { color: colors.ink, fontSize: 23, fontWeight: '900', marginTop: 8 },
  gateBody: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 7 },
  gateQuestion: { color: colors.deepGreen, fontSize: 25, fontWeight: '900', textAlign: 'center', marginTop: 20 },
  gateInput: { minHeight: 50, borderRadius: 14, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 15, marginTop: 12, color: colors.ink, fontSize: 16, textAlign: 'center' },
  gateSubmit: { marginTop: 14 },
  cancelGate: { alignSelf: 'center', padding: 13 },
  cancelGateText: { color: colors.deepGreen, fontSize: 12, fontWeight: '800' },
});

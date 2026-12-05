import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { useAppState } from '../src/context/AppStateContext';
import { colors } from '../src/theme/colors';

export default function SignInScreen() {
  const [name, setName] = useState('');
  const { signIn } = useAppState();
  const canContinue = name.trim().length > 1;

  const continueWithProfile = async () => {
    if (!canContinue) return;
    await signIn(name.trim());
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back to stories" onPress={() => router.replace('/')} style={styles.back}>
          <Text style={styles.backText}>‹</Text>
        </Pressable>
        <View style={styles.art}><Text style={styles.artText}>📚</Text><Text style={styles.sparkle}>✦</Text></View>
        <Text style={styles.eyebrow}>YOUR READING CORNER</Text>
        <Text style={styles.heading}>Keep your{ '\n' }story place.</Text>
        <Text style={styles.body}>Create a reader profile to save your place and pick up where you left off. You can keep browsing without one.</Text>
        <Text style={styles.label}>NICKNAME</Text>
        <TextInput
          accessibilityLabel="Nickname"
          autoCapitalize="none"
          maxLength={32}
          onChangeText={setName}
          onSubmitEditing={() => { void continueWithProfile(); }}
          placeholder="Choose a nickname"
          placeholderTextColor="#9A8E82"
          returnKeyType="go"
          style={styles.input}
          value={name}
        />
        <PrimaryButton disabled={!canContinue} label="Create reader profile  →" onPress={() => { void continueWithProfile(); }} style={styles.submit} />
        <Text style={styles.note}>Use a nickname, not a real name. This beta saves your profile and progress only on this device; it is not an online account.</Text>
        <Pressable accessibilityRole="button" onPress={() => router.replace('/')} style={styles.skip}>
          <Text style={styles.skipText}>Maybe later · browse stories without signing in</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, paddingHorizontal: 26, paddingTop: 10, paddingBottom: 28 },
  back: { height: 44, width: 44, borderRadius: 15, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.line },
  backText: { color: colors.ink, fontSize: 36, lineHeight: 40, marginTop: -4 },
  art: { width: 116, height: 116, borderRadius: 38, backgroundColor: colors.paleGreen, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginTop: 26, marginBottom: 24 },
  artText: { fontSize: 58 },
  sparkle: { position: 'absolute', right: 12, top: 10, color: colors.terracotta, fontSize: 23 },
  eyebrow: { color: colors.terracotta, fontSize: 10, fontWeight: '900', letterSpacing: 1.5 },
  heading: { color: colors.ink, fontSize: 36, lineHeight: 40, fontWeight: '900', marginTop: 10 },
  body: { color: colors.muted, fontSize: 14, lineHeight: 22, marginTop: 12, marginBottom: 26 },
  label: { color: colors.deepGreen, fontSize: 10, fontWeight: '900', letterSpacing: 1.2, marginBottom: 8 },
  input: { minHeight: 54, borderRadius: 16, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 16, color: colors.ink, fontSize: 15 },
  submit: { marginTop: 16 },
  note: { color: colors.muted, fontSize: 11, lineHeight: 17, textAlign: 'center', marginTop: 16 },
  skip: { alignSelf: 'center', paddingHorizontal: 12, paddingVertical: 16, marginTop: 'auto' },
  skipText: { color: colors.deepGreen, fontSize: 12, fontWeight: '700' },
});

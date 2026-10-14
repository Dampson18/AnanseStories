import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { colors } from '../theme/colors';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
  style?: ViewStyle;
  accessibilityLabel?: string;
};

export function PrimaryButton({ label, onPress, variant = 'primary', style, accessibilityLabel }: Props) {
  const outlined = variant === 'outline';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      onPress={onPress}
      android_ripple={{ color: '#FFFFFF33' }}
      style={({ pressed }) => [styles.button, outlined && styles.outline, pressed && styles.pressed, style]}
    >
      <Text style={[styles.label, outlined && styles.outlineLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 54, borderRadius: 18, backgroundColor: colors.terracotta, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 22, overflow: 'hidden' },
  outline: { backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  label: { color: colors.white, fontSize: 16, fontWeight: '800' },
  outlineLabel: { color: colors.deepGreen },
});

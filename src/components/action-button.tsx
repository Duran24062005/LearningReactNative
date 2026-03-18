import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";

import { colors } from "@/constants/theme";

type Tone = "blue" | "green" | "orange" | "red";

const tones: Record<Tone, string> = {
  blue: colors.blue,
  green: colors.green,
  orange: colors.orange,
  red: colors.red,
};

export function ActionButton({
  label,
  onPress,
  tone,
  style,
  disabled,
}: {
  label: string;
  onPress: () => void;
  tone: Tone;
  style?: ViewStyle;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) =>
        StyleSheet.flatten([
          styles.button,
          { backgroundColor: tones[tone], opacity: disabled ? 0.5 : pressed ? 0.82 : 1 },
          style,
        ])
      }
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: 16,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    color: colors.white,
    fontSize: 15,
    fontWeight: "800",
  },
});

import { ReactNode } from "react";
import { StyleSheet, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export function GradientCard({
  children,
  colors,
  style,
}: {
  children: ReactNode;
  colors: readonly [string, string, ...string[]];
  style?: ViewStyle;
}) {
  return (
    <LinearGradient colors={[...colors]} style={StyleSheet.flatten([styles.card, style])}>
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    overflow: "hidden",
  },
});

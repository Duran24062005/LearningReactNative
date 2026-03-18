import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { colors } from "@/constants/theme";

export function AppBackground({ children }: { children: ReactNode }) {
  return (
    <View style={styles.container}>
      <View style={styles.orbBlue} />
      <View style={styles.orbOrange} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  orbBlue: {
    position: "absolute",
    top: -80,
    right: -40,
    width: 220,
    height: 220,
    borderRadius: 999,
    backgroundColor: "rgba(59,130,246,0.18)",
  },
  orbOrange: {
    position: "absolute",
    bottom: 120,
    left: -60,
    width: 200,
    height: 200,
    borderRadius: 999,
    backgroundColor: "rgba(251,146,60,0.12)",
  },
});

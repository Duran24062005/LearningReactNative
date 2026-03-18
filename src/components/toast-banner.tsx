import { Pressable, StyleSheet, Text, View } from "react-native";

import { toastColors } from "@/constants/theme";
import { useToast } from "@/context/toast-context";

export function ToastBanner() {
  const { toast, hideToast } = useToast();

  if (!toast) {
    return null;
  }

  const theme = toastColors[toast.variant];

  return (
    <Pressable onPress={hideToast} style={styles.wrapper}>
      <View
        style={StyleSheet.flatten([
          styles.banner,
          { backgroundColor: theme.background, borderColor: theme.accent },
        ])}
      >
        <View style={StyleSheet.flatten([styles.dot, { backgroundColor: theme.accent }])} />
        <View style={styles.content}>
          <Text style={styles.title}>{toast.title}</Text>
          <Text style={styles.message}>{toast.message}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    top: 56,
    left: 16,
    right: 16,
    zIndex: 50,
  },
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 999,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  message: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 13,
    lineHeight: 18,
  },
});

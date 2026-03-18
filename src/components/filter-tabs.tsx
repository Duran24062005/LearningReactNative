import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "@/constants/theme";
import { TodoFilter } from "@/types/app";

const filters: { key: TodoFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "done", label: "Done" },
];

export function FilterTabs({
  value,
  onChange,
}: {
  value: TodoFilter;
  onChange: (value: TodoFilter) => void;
}) {
  return (
    <View style={styles.container}>
      {filters.map((filter) => {
        const isActive = value === filter.key;

        return (
          <Pressable
            key={filter.key}
            onPress={() => onChange(filter.key)}
            style={StyleSheet.flatten([
              styles.chip,
              {
                backgroundColor: isActive ? colors.blue : colors.surfaceSoft,
                borderColor: isActive ? colors.blue : colors.border,
              },
            ])}
          >
            <Text style={styles.label}>{filter.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
  },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  label: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "800",
  },
});

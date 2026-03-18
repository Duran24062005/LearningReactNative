import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, priorityCopy } from "@/constants/theme";
import { TodoPriority } from "@/types/app";

export function PriorityPicker({
  value,
  onChange,
}: {
  value: TodoPriority;
  onChange: (value: TodoPriority) => void;
}) {
  return (
    <View style={styles.container}>
      {(Object.keys(priorityCopy) as TodoPriority[]).map((key) => {
        const option = priorityCopy[key];
        const isActive = value === key;

        return (
          <Pressable
            key={key}
            onPress={() => onChange(key)}
            style={StyleSheet.flatten([
              styles.chip,
              {
                borderColor: option.colors[0],
                backgroundColor: isActive ? option.colors[0] : "transparent",
              },
            ])}
          >
            <Text
              style={StyleSheet.flatten([
                styles.label,
                { color: isActive ? colors.white : option.colors[1] },
              ])}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: "800",
  },
});

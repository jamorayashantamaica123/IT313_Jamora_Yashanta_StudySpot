import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export function FilterChip({ label, selected, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.chip, selected && styles.selected]}
    >
      <Text style={[styles.text, selected && styles.selectedText]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0DFE8",
    marginRight: 8,
    marginBottom: 8,
  },
  selected: {
    backgroundColor: "#1A1751",
    borderColor: "#1A1751",
  },
  text: {
    color: "#555555",
    fontSize: 12,
    fontWeight: "600",
  },
  selectedText: {
    color: "#FFFFFF",
  },
});
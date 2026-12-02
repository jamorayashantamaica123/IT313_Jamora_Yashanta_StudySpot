import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  label: string;
};

export default function AmenityChip({ label }: Props) {
  return (
    <View style={styles.chip}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: "#F0EFF9",
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  text: {
    color: "#1A1751",
    fontSize: 12,
    fontWeight: "600",
  },
});
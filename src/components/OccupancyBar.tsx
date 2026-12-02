import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { StudySpace } from "../types/studySpace";
import {
  getOccupancyColor,
  getOccupancyLabel,
  getOccupancyPercentage,
} from "../utils/helpers";

type Props = {
  space: StudySpace;
};

export default function OccupancyBar({ space }: Props) {
  const percentage = getOccupancyPercentage(space);
  const color = getOccupancyColor(space);

  return (
    <View style={styles.container}>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            {
              width: `${percentage}%`,
              backgroundColor: color,
            },
          ]}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.percentage}>{percentage}% occupied</Text>
        <Text style={[styles.label, { color }]}>
          {getOccupancyLabel(space)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  track: {
    height: 8,
    borderRadius: 8,
    backgroundColor: "#E9E8EF",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },
  percentage: {
    fontSize: 11,
    color: "#666666",
  },
  label: {
    fontSize: 11,
    fontWeight: "700",
  },
});
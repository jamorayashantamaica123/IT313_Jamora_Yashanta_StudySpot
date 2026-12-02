import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { StudySpace } from "../types/studySpace";
import OccupancyBar from "./OccupancyBar";

type Props = {
  space: StudySpace;
  isFavorite: boolean;
  onPress: () => void;
  onToggleFavorite: () => void;
};

export function SpaceCard({
  space,
  isFavorite,
  onPress,
  onToggleFavorite,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={styles.card}
    >
      <View style={styles.topRow}>
        <View style={styles.iconBox}>
          <Ionicons name="book-outline" size={24} color="#1A1751" />
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            isFavorite ? "Remove from favorites" : "Add to favorites"
          }
          hitSlop={10}
          onPress={(event) => {
            event.stopPropagation();
            onToggleFavorite();
          }}
          style={styles.favoriteButton}
        >
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={22}
            color={isFavorite ? "#D64565" : "#777777"}
          />
        </Pressable>
      </View>

      <Text style={styles.name}>{space.name}</Text>

      <Text style={styles.location}>
        {space.building} • {space.floor}
      </Text>

      <View style={styles.detailsRow}>
        <Text style={styles.type}>{space.type}</Text>
        <Text style={styles.seats}>{space.seats} seats</Text>
      </View>

      <OccupancyBar space={space} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EEEEF3",
    flex: 1,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#F0EFF9",
    alignItems: "center",
    justifyContent: "center",
  },
  favoriteButton: {
    padding: 5,
  },
  name: {
    fontSize: 15,
    fontWeight: "800",
    color: "#1A1751",
  },
  location: {
    fontSize: 12,
    color: "#777777",
    marginTop: 5,
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  type: {
    fontSize: 11,
    fontWeight: "700",
    color: "#1A1751",
    backgroundColor: "#F0EFF9",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
    overflow: "hidden",
  },
  seats: {
    fontSize: 11,
    color: "#666666",
    alignSelf: "center",
  },
});
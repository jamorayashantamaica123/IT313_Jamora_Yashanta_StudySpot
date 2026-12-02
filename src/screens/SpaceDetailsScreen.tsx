import React, { useLayoutEffect } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import type { DetailsScreenProps } from "../types/screenProps";
import OccupancyBar from "../components/OccupancyBar";
import AmenityChip from "../components/AmenityChip";
import { getAvailableSlots } from "../utils/helpers";

export default function SpaceDetailsScreen({
  navigation,
  route,
  spaces,
  favorites,
  toggleFavorite,
}: DetailsScreenProps) {
  const space = spaces.find(
    (item) => item.id === route.params.spaceId
  );

  const isFavorite = space
    ? favorites.includes(space.id)
    : false;

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Space Details",
      headerRight: () =>
        space ? (
          <Pressable
            onPress={() => toggleFavorite(space.id)}
            hitSlop={10}
            style={{ padding: 6 }}
          >
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={23}
              color={isFavorite ? "#D64565" : "#1A1751"}
            />
          </Pressable>
        ) : null,
    });
  }, [navigation, space, isFavorite, toggleFavorite]);

  if (!space) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Space not found.</Text>

        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const availableSlots = getAvailableSlots(space);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.hero}>
        <Ionicons
          name="library-outline"
          size={58}
          color="#1A1751"
        />
        <Text style={styles.heroCaption}>STUDY SPACE</Text>
      </View>

      <Text style={styles.name}>{space.name}</Text>

      <Text style={styles.location}>
        {space.building} • {space.floor}
      </Text>

      <View style={styles.infoRow}>
        <View style={styles.infoBox}>
          <Text style={styles.infoValue}>{space.type}</Text>
          <Text style={styles.infoLabel}>Space type</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoValue}>{space.seats}</Text>
          <Text style={styles.infoLabel}>Total seats</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Live Occupancy</Text>

      <View style={styles.card}>
        <OccupancyBar space={space} />
        <Text style={styles.small}>
          {space.occupied} of {space.seats} seats currently occupied
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Amenities</Text>

      <View style={styles.amenities}>
        {space.amenities.map((amenity) => (
          <AmenityChip key={amenity} label={amenity} />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Description</Text>
      <Text style={styles.description}>{space.description}</Text>

      <Text style={styles.sectionTitle}>Available Time Slots</Text>

      <View style={styles.card}>
        {space.slots.map((slot) => {
          const available = availableSlots.includes(slot);

          return (
            <View key={slot} style={styles.slotRow}>
              <Text
                style={[
                  styles.slotText,
                  !available && styles.booked,
                ]}
              >
                {slot}
              </Text>

              <Text
                style={[
                  styles.slotStatus,
                  {
                    color: available ? "#2E9D63" : "#D64545",
                  },
                ]}
              >
                {available ? "Available" : "Booked"}
              </Text>
            </View>
          );
        })}
      </View>

      <Pressable
        disabled={availableSlots.length === 0}
        onPress={() =>
          navigation.navigate("Booking", {
            spaceId: space.id,
          })
        }
        style={[
          styles.button,
          availableSlots.length === 0 && styles.disabledButton,
        ]}
      >
        <Text style={styles.buttonText}>
          {availableSlots.length === 0
            ? "No Available Slots"
            : "Book This Space"}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7FB",
  },
  content: {
    padding: 20,
    paddingBottom: 35,
  },
  hero: {
    height: 150,
    borderRadius: 18,
    backgroundColor: "#EAE9F5",
    alignItems: "center",
    justifyContent: "center",
  },
  heroCaption: {
    color: "#1A1751",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 2,
    marginTop: 8,
  },
  name: {
    color: "#1A1751",
    fontSize: 23,
    fontWeight: "900",
    marginTop: 20,
  },
  location: {
    color: "#777777",
    fontSize: 13,
    marginTop: 5,
  },
  infoRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 18,
  },
  infoBox: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    padding: 14,
  },
  infoValue: {
    color: "#1A1751",
    fontSize: 17,
    fontWeight: "800",
  },
  infoLabel: {
    color: "#888888",
    fontSize: 11,
    marginTop: 4,
  },
  sectionTitle: {
    color: "#1A1751",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 23,
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 15,
  },
  small: {
    color: "#888888",
    fontSize: 11,
    marginTop: 8,
  },
  amenities: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  description: {
    color: "#555555",
    fontSize: 14,
    lineHeight: 21,
  },
  slotRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F3",
  },
  slotText: {
    color: "#333333",
    fontSize: 13,
    fontWeight: "600",
  },
  booked: {
    color: "#999999",
    textDecorationLine: "line-through",
  },
  slotStatus: {
    fontSize: 12,
    fontWeight: "700",
  },
  button: {
    backgroundColor: "#1A1751",
    padding: 16,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 25,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  disabledButton: {
    opacity: 0.45,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
  },
  title: {
    color: "#1A1751",
    fontSize: 18,
    fontWeight: "800",
  },
});

import React from "react";
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import type { BookingsScreenProps } from "../types/screenProps";

export default function BookingsScreen({
  bookings,
  spaces,
  cancelBooking,
}: BookingsScreenProps) {
  const confirmCancel = (bookingId: string) => {
    Alert.alert(
      "Cancel Booking",
      "Are you sure you want to cancel this booking?",
      [
        {
          text: "Keep Booking",
          style: "cancel",
        },
        {
          text: "Cancel Booking",
          style: "destructive",
          onPress: () => cancelBooking(bookingId),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.heading}>My Bookings</Text>

        <Text style={styles.subtitle}>
          Review and manage your study-space reservations.
        </Text>
      </View>

      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={
          bookings.length === 0 ? styles.emptyList : styles.list
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="calendar-outline"
              size={48}
              color="#AAAAAA"
            />

            <Text style={styles.emptyTitle}>No bookings yet</Text>

            <Text style={styles.emptyText}>
              Your confirmed study-space bookings will appear here.
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const space = spaces.find(
            (entry) => entry.id === item.spaceId
          );

          return (
            <Pressable
              onLongPress={() => confirmCancel(item.id)}
              style={styles.card}
            >
              <View style={styles.cardTop}>
                <Text style={styles.spaceName}>
                  {space?.name ?? "Study space"}
                </Text>

                <View style={styles.status}>
                  <Text style={styles.statusText}>Confirmed</Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <Ionicons
                  name="calendar-outline"
                  size={14}
                  color="#777777"
                />
                <Text style={styles.detail}>{item.date}</Text>
              </View>

              <View style={styles.detailRow}>
                <Ionicons
                  name="time-outline"
                  size={14}
                  color="#777777"
                />
                <Text style={styles.detail}>{item.slot}</Text>
              </View>

              <View style={styles.detailRow}>
                <Ionicons
                  name="people-outline"
                  size={14}
                  color="#777777"
                />
                <Text style={styles.detail}>
                  {item.groupSize}{" "}
                  {item.groupSize === 1 ? "student" : "students"}
                </Text>
              </View>

              <Text style={styles.purpose} numberOfLines={2}>
                Purpose: {item.purpose}
              </Text>

              <Pressable
                onPress={() => confirmCancel(item.id)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelText}>
                  Cancel Booking
                </Text>
              </Pressable>

              <Text style={styles.longPressHint}>
                You can also long-press this booking to cancel.
              </Text>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7FB",
  },
  header: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 15,
  },
  heading: {
    color: "#1A1751",
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: -0.5,
  },
  subtitle: {
    color: "#777777",
    fontSize: 12,
    marginTop: 6,
  },
  list: {
    paddingHorizontal: 18,
    paddingBottom: 25,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  empty: {
    alignItems: "center",
    padding: 25,
  },
  emptyTitle: {
    color: "#1A1751",
    fontSize: 17,
    fontWeight: "800",
    marginTop: 13,
  },
  emptyText: {
    color: "#888888",
    fontSize: 12,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 18,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 16,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: "#EEEEF3",
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 12,
  },
  spaceName: {
    color: "#1A1751",
    fontSize: 15,
    fontWeight: "800",
    flex: 1,
  },
  status: {
    backgroundColor: "#E6F5EC",
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: 10,
  },
  statusText: {
    color: "#23834F",
    fontSize: 10,
    fontWeight: "800",
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 7,
  },
  detail: {
    color: "#666666",
    fontSize: 12,
  },
  purpose: {
    color: "#777777",
    fontSize: 11,
    marginTop: 10,
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: "#D64545",
    borderRadius: 10,
    padding: 11,
    alignItems: "center",
    marginTop: 14,
  },
  cancelText: {
    color: "#D64545",
    fontSize: 12,
    fontWeight: "800",
  },
  longPressHint: {
    color: "#AAAAAA",
    fontSize: 9,
    textAlign: "center",
    marginTop: 7,
  },
});

import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import type { BookingScreenProps } from "../types/screenProps";
import type { Booking } from "../types/studySpace";
import { getAvailableSlots } from "../utils/helpers";

export default function BookingScreen({
  navigation,
  route,
  spaces,
  user,
  addBooking,
}: BookingScreenProps) {
  const space = spaces.find(
    (item) => item.id === route.params.spaceId
  );

  const [selectedSlot, setSelectedSlot] = useState("");
  const [groupSize, setGroupSize] = useState(1);
  const [purpose, setPurpose] = useState("");
  const [slotError, setSlotError] = useState("");
  const [purposeError, setPurposeError] = useState("");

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

  const submit = () => {
    const cleanPurpose = purpose.trim();

    const nextSlotError = selectedSlot
      ? ""
      : "Please select an available time slot.";

    const nextPurposeError =
      cleanPurpose.length >= 10
        ? ""
        : "Purpose must be at least 10 characters.";

    setSlotError(nextSlotError);
    setPurposeError(nextPurposeError);

    if (nextSlotError || nextPurposeError) return;

    const booking: Booking = {
      id: `${Date.now()}`,
      spaceId: space.id,
      studentName: user.fullName,
      date: new Date().toLocaleDateString(),
      slot: selectedSlot,
      groupSize,
      purpose: cleanPurpose,
    };

    const success = addBooking(booking);

    if (!success) {
      Alert.alert(
        "Slot unavailable",
        "This slot has already been booked. Please select another time."
      );

      setSelectedSlot("");
      return;
    }

    Alert.alert(
      "Booking Confirmed!",
      `Your booking for ${space.name} has been confirmed.`,
      [
        {
          text: "View My Bookings",
          onPress: () => {
            navigation.navigate("Main", {
              screen: "Bookings",
            });
          },
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Book Your Study Space</Text>

        <Text style={styles.subtitle}>
          {space.name} • {space.building}
        </Text>

        <Text style={styles.section}>
          1. Select a Time Slot
        </Text>

        <View style={styles.slots}>
          {space.slots.map((slot) => {
            const available = availableSlots.includes(slot);
            const selected = selectedSlot === slot;

            return (
              <Pressable
                key={slot}
                disabled={!available}
                onPress={() => {
                  setSelectedSlot(slot);
                  setSlotError("");
                }}
                style={[
                  styles.slot,
                  selected && styles.selectedSlot,
                  !available && styles.unavailableSlot,
                ]}
              >
                <Ionicons
                  name={
                    !available
                      ? "close-circle-outline"
                      : selected
                        ? "checkmark-circle"
                        : "time-outline"
                  }
                  size={17}
                  color={
                    !available
                      ? "#999999"
                      : selected
                        ? "#FFFFFF"
                        : "#1A1751"
                  }
                />

                <Text
                  style={[
                    styles.slotText,
                    selected && styles.selectedText,
                    !available && styles.unavailableText,
                  ]}
                >
                  {slot}
                </Text>

                {!available ? (
                  <Text style={styles.bookedText}>Booked</Text>
                ) : null}
              </Pressable>
            );
          })}
        </View>

        {slotError ? (
          <Text style={styles.error}>{slotError}</Text>
        ) : null}

        <Text style={styles.section}>2. Group Size</Text>

        <View style={styles.counter}>
          <Pressable
            disabled={groupSize <= 1}
            onPress={() =>
              setGroupSize((current) =>
                Math.max(1, current - 1)
              )
            }
            style={styles.counterButton}
          >
            <Ionicons name="remove" size={22} color="#1A1751" />
          </Pressable>

          <View style={styles.counterMiddle}>
            <Text style={styles.counterNumber}>{groupSize}</Text>
            <Text style={styles.muted}>
              {groupSize === 1 ? "Student" : "Students"}
            </Text>
          </View>

          <Pressable
            disabled={groupSize >= space.seats}
            onPress={() =>
              setGroupSize((current) =>
                Math.min(space.seats, current + 1)
              )
            }
            style={styles.counterButton}
          >
            <Ionicons name="add" size={22} color="#1A1751" />
          </Pressable>
        </View>

        <Text style={styles.hint}>
          Maximum capacity: {space.seats} students
        </Text>

        <Text style={styles.section}>
          3. Purpose of Booking
        </Text>

        <TextInput
          value={purpose}
          onChangeText={(value) => {
            setPurpose(value);

            if (value.trim().length >= 10) {
              setPurposeError("");
            }
          }}
          placeholder="Explain what you will use the space for..."
          placeholderTextColor="#999999"
          multiline
          maxLength={200}
          textAlignVertical="top"
          style={[
            styles.input,
            purposeError ? styles.inputError : null,
          ]}
        />

        <Text style={styles.counterText}>
          {purpose.length}/200 characters (minimum 10)
        </Text>

        {purposeError ? (
          <Text style={styles.error}>{purposeError}</Text>
        ) : null}

        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>
            Booking Summary
          </Text>

          <SummaryRow label="Student" value={user.fullName} />
          <SummaryRow
            label="Date"
            value={new Date().toLocaleDateString()}
          />
          <SummaryRow
            label="Time"
            value={selectedSlot || "Not selected"}
          />
          <SummaryRow
            label="Group size"
            value={`${groupSize} ${
              groupSize === 1 ? "student" : "students"
            }`}
          />
        </View>

        <Pressable
          disabled={availableSlots.length === 0}
          onPress={submit}
          style={[
            styles.button,
            availableSlots.length === 0 && styles.disabled,
          ]}
        >
          <Text style={styles.buttonText}>Confirm Booking</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={styles.summaryValue}>{value}</Text>
    </View>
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
  title: {
    color: "#1A1751",
    fontSize: 23,
    fontWeight: "900",
  },
  subtitle: {
    color: "#777777",
    fontSize: 13,
    marginTop: 6,
    marginBottom: 22,
  },
  section: {
    color: "#1A1751",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 20,
    marginBottom: 11,
  },
  slots: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },
  slot: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDDBEA",
    borderRadius: 11,
    paddingVertical: 11,
    paddingHorizontal: 10,
  },
  selectedSlot: {
    backgroundColor: "#1A1751",
    borderColor: "#1A1751",
  },
  unavailableSlot: {
    backgroundColor: "#EEEEEE",
    borderColor: "#E2E2E2",
  },
  slotText: {
    color: "#1A1751",
    fontSize: 12,
    fontWeight: "700",
  },
  selectedText: {
    color: "#FFFFFF",
  },
  unavailableText: {
    color: "#999999",
    textDecorationLine: "line-through",
  },
  bookedText: {
    color: "#999999",
    fontSize: 9,
  },
  error: {
    color: "#D64545",
    fontSize: 12,
    marginTop: 7,
  },
  counter: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 13,
    borderRadius: 13,
  },
  counterButton: {
    width: 42,
    height: 42,
    backgroundColor: "#F0EFF9",
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  counterMiddle: {
    width: 100,
    alignItems: "center",
  },
  counterNumber: {
    color: "#1A1751",
    fontSize: 25,
    fontWeight: "900",
  },
  muted: {
    color: "#777777",
    fontSize: 11,
  },
  hint: {
    color: "#888888",
    fontSize: 11,
    textAlign: "center",
    marginTop: 7,
  },
  input: {
    minHeight: 105,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDDBEA",
    borderRadius: 12,
    padding: 13,
    color: "#222222",
    fontSize: 13,
  },
  inputError: {
    borderColor: "#D64545",
  },
  counterText: {
    textAlign: "right",
    color: "#999999",
    fontSize: 10,
    marginTop: 5,
  },
  summary: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 14,
    marginTop: 22,
  },
  summaryTitle: {
    color: "#1A1751",
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    gap: 12,
  },
  summaryLabel: {
    color: "#888888",
    fontSize: 12,
  },
  summaryValue: {
    color: "#333333",
    fontSize: 12,
    fontWeight: "700",
    flexShrink: 1,
    textAlign: "right",
  },
  button: {
    backgroundColor: "#1A1751",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 14,
  },
  disabled: {
    opacity: 0.45,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
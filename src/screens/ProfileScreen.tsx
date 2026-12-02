
import React from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import type { ProfileScreenProps } from "../types/screenProps";

export default function ProfileScreen({
  user,
  bookings,
  favorites,
  reminders,
  setReminders,
  logout,
}: ProfileScreenProps) {
  const initials = user.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  const confirmLogout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out?",
      [
        {
          text: "Stay",
          style: "cancel",
        },
        {
          text: "Log Out",
          style: "destructive",
          onPress: logout,
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.heading}>My Profile</Text>
          <Text style={styles.subtitle}>
            Manage your account and preferences.
          </Text>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.initials}>{initials || "S"}</Text>
          </View>

          <Text style={styles.name}>{user.fullName}</Text>
          <Text style={styles.section}>{user.section}</Text>

          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>
                {bookings.length}
              </Text>
              <Text style={styles.statLabel}>Bookings</Text>
            </View>

            <View style={styles.separator} />

            <View style={styles.stat}>
              <Text style={styles.statNumber}>
                {favorites.length}
              </Text>
              <Text style={styles.statLabel}>Favorites</Text>
            </View>
          </View>
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingIcon}>
            <Ionicons
              name="notifications-outline"
              size={21}
              color="#1A1751"
            />
          </View>

          <View style={styles.settingText}>
            <Text style={styles.settingTitle}>
              Booking Reminders
            </Text>
            <Text style={styles.settingDescription}>
              Turn reminders on or off.
            </Text>
          </View>

          <Switch
            value={reminders}
            onValueChange={setReminders}
            trackColor={{
              false: "#CCCCCC",
              true: "#A8A5D1",
            }}
            thumbColor={reminders ? "#1A1751" : "#F4F4F4"}
          />
        </View>

        <Pressable onPress={confirmLogout} style={styles.logout}>
          <Ionicons
            name="log-out-outline"
            size={19}
            color="#D64545"
          />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7FB",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  header: {
    paddingTop: 12,
    marginBottom: 20,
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
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 22,
    alignItems: "center",
    elevation: 2,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#1A1751",
    alignItems: "center",
    justifyContent: "center",
  },
  initials: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "900",
  },
  name: {
    color: "#1A1751",
    fontSize: 18,
    fontWeight: "900",
    marginTop: 13,
    textAlign: "center",
  },
  section: {
    color: "#888888",
    fontSize: 12,
    marginTop: 4,
  },
  stats: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "center",
    marginTop: 22,
  },
  stat: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    color: "#1A1751",
    fontSize: 21,
    fontWeight: "900",
  },
  statLabel: {
    color: "#888888",
    fontSize: 11,
    marginTop: 3,
  },
  separator: {
    width: 1,
    backgroundColor: "#EEEEEE",
  },
  settingRow: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F0EFF9",
    alignItems: "center",
    justifyContent: "center",
  },
  settingText: {
    flex: 1,
    marginLeft: 11,
  },
  settingTitle: {
    color: "#333333",
    fontSize: 13,
    fontWeight: "800",
  },
  settingDescription: {
    color: "#888888",
    fontSize: 10,
    marginTop: 3,
  },
  logout: {
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 20,
  },
  logoutText: {
    color: "#D64545",
    fontSize: 13,
    fontWeight: "800",
  },
});

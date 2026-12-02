import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { LoginScreenProps } from "../types/screenProps";

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [fullName, setFullName] = useState("");
  const [section, setSection] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (!fullName.trim() || !section.trim()) {
      setError("Please enter both your full name and section.");
      return;
    }

    setError("");
    onLogin(fullName, section);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.content}>
        <View style={styles.logo}>
          <Ionicons name="book" size={38} color="#FFFFFF" />
        </View>

        <Text style={styles.title}>StudySpot</Text>
        <Text style={styles.subtitle}>
          Find your perfect place to study.
        </Text>

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          value={fullName}
          onChangeText={setFullName}
          placeholder="Enter your full name"
          placeholderTextColor="#999999"
          autoCapitalize="words"
          style={styles.input}
        />

        <Text style={styles.label}>Section</Text>
        <TextInput
          value={section}
          onChangeText={setSection}
          placeholder="Enter your section"
          placeholderTextColor="#999999"
          autoCapitalize="characters"
          style={styles.input}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable onPress={submit} style={styles.button}>
          <Text style={styles.buttonText}>Sign In</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7FB",
    justifyContent: "center",
    padding: 24,
  },
  content: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 22,
    elevation: 3,
  },
  logo: {
    width: 70,
    height: 70,
    borderRadius: 22,
    backgroundColor: "#1A1751",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 15,
  },
  title: {
    fontSize: 30,
    fontWeight: "900",
    color: "#1A1751",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#777777",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 28,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#333333",
    marginBottom: 7,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#DDDBEA",
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: "#222222",
    backgroundColor: "#FFFFFF",
  },
  error: {
    color: "#D64545",
    fontSize: 12,
    marginTop: 10,
  },
  button: {
    backgroundColor: "#1A1751",
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
});
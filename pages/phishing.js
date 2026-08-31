import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { phishingAnalyze } from "../services/api"; // Assuming an API function is implemented in api.js
import { LinearGradient } from "expo-linear-gradient"; // Import LinearGradient
import { ScrollView } from "react-native-gesture-handler";

const SpamAnalyserScreen = () => {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState("");

  const handleCheck = async () => {
    if (!email.trim()) {
      Alert.alert("Error", "Please enter a valid email.");
      return;
    }
    try {
      const response = await phishingAnalyze(email);
      if (response?.warnings?.length > 0) {
        setResult("MAIL CONSISTS SUSPICIOUS CONTENT");
      } else {
        setResult("THIS MAIL IS SAFE");
      }
    } catch (error) {
      console.error("Error analyzing email:", error);
      Alert.alert("Error", "Failed to analyze the email. Please try again.");
    }
  };

  return (
    <LinearGradient
      colors={["#00416a", "#23297a", "#000000"]}
      style={styles.gradientContainer}
    >
      <ScrollView style={styles.container}>
        {/* Phishing Detection Section */}
        <LinearGradient
          colors={["#eedc82", "#ffd300", "#DAA520"]}
          style={styles.section}
        >
          <View>
            <Text style={styles.heading}>
              Phishing Detection: Stay Vigilant, Avoid Scams
            </Text>
            <Text style={styles.description}>
              Discover the latest techniques to identify and prevent phishing
              attacks. Our comprehensive guide covers email verification, URL
              analysis, and social engineering tactics to keep your online
              activities safe.
            </Text>
            <TouchableOpacity style={styles.guidelinesButton}>
              <Text style={styles.buttonText}>User Guidelines</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Security Section */}
        <LinearGradient
          colors={["#eedc82", "#ffd300", "#DAA520"]}
          style={styles.section}
        >
          <View>
            <Text style={styles.heading}>Maximize Your Online Security</Text>
            <Text style={styles.description}>
              Empower yourself with our expert-curated phishing detection
              resources. From spotting suspicious emails to safeguarding your
              digital identity.
            </Text>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Email body</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Paste here"
                placeholderTextColor="#aaa"
                multiline
                value={email}
                onChangeText={setEmail}
              />
              <TouchableOpacity
                style={styles.checkButton}
                onPress={handleCheck}
              >
                <Text style={styles.buttonText}>Check</Text>
              </TouchableOpacity>
              {result ? (
                <View
                  style={[
                    styles.resultContainer,
                    result === "THIS MAIL IS SAFE"
                      ? { backgroundColor: "#e8f5e9" }
                      : { backgroundColor: "#ffebee" },
                  ]}
                >
                  <Text style={styles.resultText}>Result:</Text>
                  <Text
                    style={[
                      styles.resultMessage,
                      result === "THIS MAIL IS SAFE"
                        ? { color: "#388e3c" }
                        : { color: "#d32f2f" },
                    ]}
                  >
                    {result}
                  </Text>
                </View>
              ) : null}
            </View>
          </View>
        </LinearGradient>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    borderRadius: 10,
    padding: 20,
    marginTop: 40,
    elevation: 10,
  },
  heading: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#002D62",
  },
  description: {
    fontSize: 14,
    textAlign: "center",
    color: "#555555",
    marginBottom: 20,
    lineHeight: 20,
  },
  guidelinesButton: {
    backgroundColor: "#FF4C4C",
    paddingVertical: 12,
    borderRadius: 15,
    alignItems: "center",
  },
  inputContainer: {
    marginTop: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  textInput: {
    height: 120,
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: "#FFFFFF",
    color: "#333333",
    textAlignVertical: "top",
  },
  checkButton: {
    backgroundColor: "#007BFF",
    paddingVertical: 12,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 12,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  resultContainer: {
    marginTop: 20,
    padding: 10,
    borderRadius: 8,
  },
  resultText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1f1f1f",
    marginBottom: 5,
  },
  resultMessage: {
    fontSize: 14,
    color: "#333",
  },
});

export default SpamAnalyserScreen;

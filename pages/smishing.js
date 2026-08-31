import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { smishingAnalyse } from "../services/api"; // Assuming an API function is implemented in api.js
import { LinearGradient } from "expo-linear-gradient"; // Import LinearGradient

const SmishingDetectionScreen = () => {
  const [smsBody, setSmsBody] = useState("");
  const [response, setResponse] = useState("");

  const handleAnalyze = async () => {
    if (!smsBody.trim()) {
      Alert.alert("Error", "Please enter SMS content to analyze.");
      return;
    }

    setResponse("Analyzing..."); // Simulate loading state

    try {
      // Call the API with the SMS body
      const result = await smishingAnalyse(smsBody);

      // Debugging: Log the response to understand its structure
      console.log("API Response:", result);

      // Check the API response status and detected patterns
      if (result?.status === "warning" && result?.detected_patterns) {
        setResponse("THIS SMS CONTAINS POTENTIAL SMISHING KEYWORDS");
      } else if (result?.status === "safe") {
        setResponse("THIS SMS IS SAFE");
      } else {
        setResponse("Unable to analyze the SMS content.");
      }
    } catch (error) {
      console.error("Error analyzing SMS:", error);
      Alert.alert("Error", "Failed to analyze the SMS. Please try again.");
      setResponse("An error occurred. Please try again.");
    }
  };

  return (
    <LinearGradient
      colors={["#00416a", "#23297a", "#000000"]} // Gradient colors
      style={styles.gradientContainer}
    >
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <LinearGradient
            colors={["#eedc82", "#ffd300", "#DAA520"]}
            style={styles.section}
          >
            <View>
              <Text style={styles.heading}>
                Smishing Detection: Stay Vigilant, Avoid Scams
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

          {/* SMS Input Section with Golden Gradient */}
          <LinearGradient
            colors={["#eedc82", "#ffd300", "#DAA520"]}
            style={styles.card}
          >
            <Text style={[styles.cardHeaderText, { color: "#4B2900" }]}>
              Enter SMS body
            </Text>
            <TextInput
              style={styles.textInput}
              placeholder="Paste here"
              placeholderTextColor="#5C3C00"
              multiline
              value={smsBody}
              onChangeText={setSmsBody}
            />
            <TouchableOpacity
              style={styles.analyzeButton}
              onPress={handleAnalyze}
            >
              <Text style={styles.analyzeButtonText}>Analyze</Text>
            </TouchableOpacity>
          </LinearGradient>

          {response ? (
            <View
              style={[
                styles.responseContainer,
                response === "THIS SMS IS SAFE"
                  ? { backgroundColor: "green" }
                  : { backgroundColor: "red" },
              ]}
            >
              <Text style={styles.responseHeaderText}>Result:</Text>
              <Text style={styles.responseText}>{response}</Text>
            </View>
          ) : null}
        </ScrollView>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    // paddingHorizontal: 20,
  },
  section: {
    borderRadius: 10,
    padding: 20,
    marginTop: 40,
    elevation: 10,
  },
  section1: {
    backgroundColor: "#F9F9F9",
    borderRadius: 10,
    padding: 20,
    marginTop: 40,
    // borderBottomWidth: 2,
    // borderBottomColor: "#6495ed",
    shadowColor: "#32174d", // Shadow color
    shadowOffset: { width: 0, height: 5 }, // Offset shadow vertically
    shadowRadius: 5, // Shadow blur
    elevation: 10, // For Android shadow
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#002D62",
  },
  description: {
    fontSize: 14,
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
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#EAF6FF",
    borderRadius: 10,
    padding: 20,
    marginTop: 40,
    borderWidth: 1.5,
    // borderColor: "#87ceeb",
    width: "100%",
    // elevation: 5,
  },
  cardHeaderText: {
    fontSize: 16,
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
  analyzeButton: {
    backgroundColor: "#007BFF",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
  },
  analyzeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  responseContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#e6f7ff",
    borderRadius: 8,
    width: "100%",
  },
  responseHeaderText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
  },
  responseText: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
  },
});

export default SmishingDetectionScreen;

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import * as Clipboard from "expo-clipboard";
import { Picker } from "@react-native-picker/picker";
import { LinearGradient } from "expo-linear-gradient"; // Import LinearGradient

const copyToClipboard = (text) => {
  Clipboard.setStringAsync(text);
  Alert.alert("Copied to Clipboard", "The result has been copied!");
};

const UrlEncodingDecodingScreen = () => {
  const [selectedOption, setSelectedOption] = useState("Encode a URL");
  const [urlInput, setUrlInput] = useState("");
  const [output, setOutput] = useState("");

  const handleSubmit = () => {
    if (!urlInput.trim()) {
      Alert.alert("Error", "Please enter a valid URL.");
      return;
    }

    try {
      let result = "";
      if (selectedOption === "Encode a URL") {
        result = encodeURIComponent(urlInput);
      } else if (selectedOption === "Decode a URL") {
        result = decodeURIComponent(urlInput);
      }
      setOutput(result);
    } catch (error) {
      console.error("Error processing URL:", error);
      Alert.alert(
        "Error",
        "An error occurred while processing the URL. Please check the input and try again."
      );
    }
  };

  return (
    <LinearGradient
      colors={["#00416a", "#23297a", "#000000"]} // Gradient colors
      style={styles.gradientContainer}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header Section */}
          <LinearGradient
            colors={["#eedc82", "#ffd300", "#DAA520"]}
            style={styles.section}
          >
            <View>
              <Text style={styles.headerText}>
                URL Encoding and Decoding: Simplify Data Transmission, Ensure
                Accuracy
              </Text>
              <Text style={styles.subText}>
                Learn how URL encoding and decoding play a vital role in secure
                and accurate data transmission. Our in-depth guide explains the
                process of encoding special characters, decoding URLs, and their
                significance in ensuring seamless communication between servers
                and browsers.
              </Text>
              <TouchableOpacity style={styles.guidelineButton}>
                <Text style={styles.buttonText}>User Guidelines</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>

          {/* Input Section */}
          <LinearGradient
            colors={["#eedc82", "#ffd300", "#DAA520"]}
            style={styles.section}
          >
            <View>
              <Text style={styles.sectionHeader}>
                Optimize Your Communication
              </Text>
              <Text style={styles.sectionSubText}>
                Empower yourself with our expert-curated URL encoding and
                decoding resources. Learn to encode special characters, decode
                URLs accurately, and ensure seamless data transmission in your
                online interactions.
              </Text>

              <View style={styles.card}>
                <Text style={styles.cardHeaderText}>Select an Option</Text>
                <Picker
                  selectedValue={selectedOption}
                  style={styles.picker}
                  onValueChange={(itemValue) => {
                    setSelectedOption(itemValue);
                    setOutput(""); // Reset output when option changes
                  }}
                >
                  <Picker.Item label="Encode a URL" value="Encode a URL" />
                  <Picker.Item label="Decode a URL" value="Decode a URL" />
                </Picker>
                <TextInput
                  style={styles.textInput}
                  placeholder={`Enter the URL to ${selectedOption.toLowerCase()}`}
                  placeholderTextColor="#a1a1a1"
                  multiline
                  value={urlInput}
                  onChangeText={setUrlInput}
                />
                <TouchableOpacity
                  style={styles.submitButton}
                  onPress={handleSubmit}
                >
                  <Text style={styles.submitButtonText}>Submit</Text>
                </TouchableOpacity>
              </View>

              {output ? (
                <View style={styles.outputContainer}>
                  <Text style={styles.outputHeader}>Result:</Text>
                  <TouchableOpacity onPress={() => copyToClipboard(output)}>
                    <Text style={styles.outputText}>{output}</Text>
                  </TouchableOpacity>
                  <Text style={styles.outputEnd}>
                    ( Click on the URL to copy )
                  </Text>
                </View>
              ) : null}
            </View>
          </LinearGradient>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 20,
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
    shadowColor: "#32174d",
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 5,
    elevation: 10,
  },
  section2: {
    backgroundColor: "#EAF6FF",
    borderRadius: 10,
    padding: 20,
    marginTop: 40,
    borderWidth: 1.5,
    borderColor: "#87ceeb",
  },
  headerText: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#002D62",
  },
  subText: {
    fontSize: 14,
    textAlign: "center",
    color: "#555555",
    marginBottom: 20,
    lineHeight: 20,
  },
  guidelineButton: {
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
  sectionHeader: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#002D62",
  },
  sectionSubText: {
    textAlign: "center",
    color: "#555555",
    marginBottom: 20,
    lineHeight: 20,
  },
  cardHeaderText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  picker: {
    height: 50,
    color: "#2d3748",
    backgroundColor: "#FFFFFF",
    marginBottom: 20,
  },
  textInput: {
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#CCCCCC",
    marginBottom: 20,
    textAlignVertical: "top",
    paddingVertical: 15,
    fontSize: 14,
    color: "#333333",
    backgroundColor: "#FFFFFF",
  },
  submitButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 10,
    borderRadius: 8,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  outputContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "white",
    borderRadius: 8,
    width: "100%",
  },
  outputHeader: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2563eb",
    marginBottom: 5,
  },
  outputText: {
    fontSize: 14,
    color: "#1a202c",
  },
  outputEnd: {
    marginTop: 10,
    textAlign: "center",
    color: "#a9a9a9",
    fontSize: 14,
  },
});

export default UrlEncodingDecodingScreen;

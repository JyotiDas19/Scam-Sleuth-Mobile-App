import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView } from "react-native-gesture-handler";

const SpamAnalyserScreen = () => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const pickFile = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: ["image/gif", "image/png"],
        copyToCacheDirectory: true,
      });

      if (res.canceled) {
        Alert.alert("Error", "No file selected. Please try again.");
        return;
      }

      const selectedFile = res.assets[0];
      console.log("Selected File:", selectedFile);

      setFile({
        uri: selectedFile.uri,
        name: selectedFile.name || "uploaded.gif",
        type: selectedFile.mimeType || "image/gif",
      });
    } catch (err) {
      console.error("File selection error:", err);
      Alert.alert("Error", "Unable to pick a file");
    }
  };

  const analyzeFile = async () => {
    if (!file) {
      Alert.alert("Error", "Please select a GIF file first");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", {
        uri: file.uri,
        name: file.name || "uploaded.gif",
        type: "image/gif",
      });

      const response = await fetch(
        "https://scam-sleuth-server.onrender.com/api/gifdecode",
        {
          method: "POST",
          body: formData, // Do not set Content-Type (browser sets it automatically)
        }
      );

      console.log("Full response object:", response);

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      // Read raw text response first
      const text = await response.text();
      console.log("Raw response text:", text);

      // If empty response, handle gracefully
      if (!text) {
        throw new Error("Empty response from server");
      }

      const data = JSON.parse(text);
      console.log("Parsed JSON response:", data);

      // Extract hidden messages and format the output correctly
      const hiddenMessages =
        data.hidden_messages && data.hidden_messages.length > 0
          ? `Hidden Message: "${data.hidden_messages.join(", ")}"`
          : "Hidden Message: none";

      setResult(hiddenMessages);
    } catch (error) {
      console.error("Upload Error:", error);
      Alert.alert("Error", `Failed to analyze the GIF: ${error.message}`);
    }
    setLoading(false);
  };

  return (
    <LinearGradient
      colors={["#00416a", "#23297a", "#000000"]}
      style={styles.gradientContainer}
    >
      <ScrollView style={styles.container}>
        <LinearGradient
          colors={["#eedc82", "#ffd300", "#DAA520"]}
          style={styles.section}
        >
          <View>
            <Text style={styles.heading}>
              GIF Decoder: Decode. Discover. Delight
            </Text>
            <Text style={styles.description}>
              Uncover hidden details in GIFs with our powerful decoder—analyze
              frames, extract insights, and enhance your experience
              effortlessly.
            </Text>
            <TouchableOpacity style={styles.guidelinesButton}>
              <Text style={styles.buttonText}>User Guidelines</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <LinearGradient
          colors={["#eedc82", "#ffd300", "#DAA520"]}
          style={styles.section}
        >
          <View>
            <Text style={styles.heading}>Analyze your GIF file</Text>
            <Text style={styles.description}>
              Upload your GIF file to analyze its contents.
            </Text>

            <TouchableOpacity style={styles.uploadButton} onPress={pickFile}>
              <Text style={styles.buttonText}>Select GIF File</Text>
            </TouchableOpacity>

            {file && (
              <Text style={styles.fileName}>Selected File: {file.name}</Text>
            )}

            <TouchableOpacity style={styles.checkButton} onPress={analyzeFile}>
              <Text style={styles.buttonText}>Check</Text>
            </TouchableOpacity>

            {loading && (
              <ActivityIndicator
                size="large"
                color="#007BFF"
                style={{ marginTop: 10 }}
              />
            )}

            {result ? (
              <View
                style={[
                  styles.resultContainer,
                  result.includes("SAFE")
                    ? { backgroundColor: "#e8f5e9" }
                    : { backgroundColor: "#ffebee" },
                ]}
              >
                <Text style={styles.resultText}>Result:</Text>
                <Text
                  style={[
                    styles.resultMessage,
                    result.includes("SAFE")
                      ? { color: "#388e3c" }
                      : { color: "#d32f2f" },
                  ]}
                >
                  {result}
                </Text>
              </View>
            ) : null}
          </View>
        </LinearGradient>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientContainer: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 20 },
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
  uploadButton: {
    backgroundColor: "#007BFF",
    paddingVertical: 12,
    borderRadius: 15,
    alignItems: "center",
  },
  checkButton: {
    backgroundColor: "#007BFF",
    paddingVertical: 12,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 12,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  fileName: { marginTop: 10, fontSize: 14, color: "#333", textAlign: "center" },
  resultContainer: { marginTop: 20, padding: 10, borderRadius: 8 },
  resultText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1f1f1f",
    marginBottom: 5,
  },
  resultMessage: { fontSize: 14, color: "#333" },
});

export default SpamAnalyserScreen;

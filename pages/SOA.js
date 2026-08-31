import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { querySoa } from "../services/api"; // Update with correct path to api.js
import { LinearGradient } from "expo-linear-gradient"; // Import LinearGradient

const SOAScreen = () => {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [soaRecords, setSoaRecords] = useState(null);

  const handleAnalyze = async () => {
    if (!domain.trim()) {
      Alert.alert("Invalid Input", "Please enter a valid domain.");
      return;
    }

    setLoading(true);

    try {
      const result = await querySoa(domain);
      if (result.status === "success") {
        setSoaRecords(result.SOA_Records);
        console.log("Analysis Completed", `SOA records for: ${domain}`);
      } else {
        Alert.alert("Error", result.message || "No SOA records found.");
      }
    } catch (error) {
      console.error("Error fetching SOA records:", error);
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={["#00416a", "#23297a", "#000000"]} // Gradient colors
      style={styles.gradientContainer}
    >
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header Section */}
        <LinearGradient
          colors={["#eedc82", "#ffd300", "#DAA520"]}
          style={styles.section}
        >
          <View>
            <Text style={styles.title}>
              SOA Validation: Ensure Accuracy, Avoid Discrepancies
            </Text>
            <Text style={styles.description}>
              Explore the latest strategies for accurate SOA verification. Our
              detailed guide covers DNS validation, record consistency checks,
              and troubleshooting techniques to ensure seamless domain
              management.
            </Text>
            <TouchableOpacity style={styles.guidelinesButton}>
              <Text style={styles.guidelinesButtonText}>User Guidelines</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Analyze Section */}
        <LinearGradient
          colors={["#eedc82", "#ffd300", "#DAA520"]}
          style={styles.section}
        >
          <View>
            <Text style={styles.analyzeTitle}>Analyze SOA Records</Text>
            <Text style={styles.analyzeDescription}>
              Enter a domain name to fetch its SOA (Start of Authority) records
              and ensure proper DNS configuration.
            </Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="e.g., example.com"
                placeholderTextColor="#aaa"
                value={domain}
                onChangeText={setDomain}
              />
            </View>
            <TouchableOpacity
              style={styles.analyzeButton}
              onPress={handleAnalyze}
              disabled={loading}
            >
              <Text style={styles.analyzeButtonText}>
                {loading ? "Analyzing..." : "Analyze"}
              </Text>
            </TouchableOpacity>

            {soaRecords && (
              <View style={styles.resultsContainer}>
                <Text style={styles.resultsTitle}>SOA Records:</Text>
                {soaRecords.map((record, index) => (
                  <View key={index} style={styles.resultItem}>
                    <Text>
                      <Text style={{ fontWeight: "bold" }}>Primary NS:</Text>{" "}
                      {record.Primary_NS}
                    </Text>
                    <Text>
                      <Text style={{ fontWeight: "bold" }}>
                        Responsible Party:
                      </Text>{" "}
                      {record.Responsible_Party}
                    </Text>
                    <Text>
                      <Text style={{ fontWeight: "bold" }}>Serial:</Text>{" "}
                      {record.Serial}
                    </Text>
                    <Text>
                      <Text style={{ fontWeight: "bold" }}>Refresh:</Text>{" "}
                      {record.Refresh}
                    </Text>
                    <Text>
                      <Text style={{ fontWeight: "bold" }}>Retry:</Text>{" "}
                      {record.Retry}
                    </Text>
                    <Text>
                      <Text style={{ fontWeight: "bold" }}>Expire:</Text>{" "}
                      {record.Expire}
                    </Text>
                    <Text>
                      <Text style={{ fontWeight: "bold" }}>Minimum:</Text>{" "}
                      {record.Minimum}
                    </Text>
                  </View>
                ))}
              </View>
            )}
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
    flexGrow: 1,
    padding: 20,
  },
  section: {
    borderRadius: 10,
    padding: 20,
    marginTop: 40,
    elevation: 10,
    marginBottom: 20,
  },
  header: {
    backgroundColor: "#F9F9F9",
    borderRadius: 10,
    padding: 20,
    shadowColor: "#32174d",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 5,
    elevation: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#002D62",
  },
  description: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
    color: "#4a5568",
    marginBottom: 20,
  },
  guidelinesButton: {
    backgroundColor: "#FF4C4C",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 15,
    alignItems: "center",
  },
  guidelinesButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  analyzeContainer: {
    backgroundColor: "#EAF6FF",
    borderRadius: 10,
    padding: 20,
    borderWidth: 1.5,
    borderColor: "#87ceeb",
  },
  analyzeTitle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#002D62",
  },
  analyzeDescription: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
    color: "#4a5568",
    marginBottom: 20,
  },
  inputWrapper: {
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#CCCCCC",
    marginBottom: 20,
    textAlignVertical: "top",
  },
  input: {
    borderWidth: 0,
    padding: 15,
    fontSize: 14,
    color: "#333333",
    backgroundColor: "#FFFFFF",
  },
  analyzeButton: {
    backgroundColor: "#007BFF",
    paddingVertical: 12,
    borderRadius: 15,
    alignItems: "center",
  },
  analyzeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  resultsContainer: {
    marginTop: 20,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2d3748",
  },
  resultItem: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: "#dddeea",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 3,
  },
});

export default SOAScreen;

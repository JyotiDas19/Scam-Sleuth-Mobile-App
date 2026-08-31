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
import { queryCaa } from "../services/api"; // Update with the correct path to api.js
import { LinearGradient } from "expo-linear-gradient"; // Import LinearGradient

const CAAScreen = () => {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [caaRecords, setCaaRecords] = useState(null);
  const [errorMessage, setErrorMessage] = useState(""); // New state to handle error message display

  const handleSubmit = async () => {
    if (!domain.trim()) {
      Alert.alert("Invalid Input", "Please enter a valid domain.");
      return;
    }

    setLoading(true);
    setErrorMessage(""); // Reset error message before making the query

    try {
      const result = await queryCaa(domain);
      console.log("Backend Response:", result); // Log the result to confirm structure

      if (
        result.status === "success" &&
        Array.isArray(result.caaRecords) &&
        result.caaRecords.length > 0
      ) {
        setCaaRecords(result.caaRecords);
        setErrorMessage(""); // Reset the error message if records are found
        Alert.alert("Query Completed", `CAA records for: ${domain}`);
      } else {
        setCaaRecords([]); // Clear any existing records if no records found
        setErrorMessage("No CAA record found for this domain.");
      }
    } catch (error) {
      console.error("Error fetching CAA records:", error.message);
      Alert.alert(
        "Error",
        error.response
          ? `Failed to fetch CAA records. Status: ${error.response.status}`
          : "Failed to fetch CAA records. Please try again later."
      );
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
              CAA: Strengthening Web Security, Preventing Data Breaches
            </Text>
            <Text style={styles.description}>
              Learn how the Certificate Authority Authorization (CAA) helps
              protect your website from unauthorized certificate issuers. This
              guide explains the role of CAA in ensuring only trusted
              Certificate Authorities (CAs) can issue certificates for your
              domain. Enhance your website security, mitigate risks, and protect
              your users' information today!
            </Text>
            <TouchableOpacity style={styles.guidelinesButton}>
              <Text style={styles.guidelinesButtonText}>User Guidelines</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Query Section */}
        <LinearGradient
          colors={["#eedc82", "#ffd300", "#DAA520"]}
          style={styles.section}
        >
          <View>
            <Text style={styles.queryTitle}>Query CAA Records</Text>
            <Text style={styles.queryDescription}>
              Enter a domain to retrieve its Certificate Authority Authorization
              (CAA) records. Ensure the domain is valid to get accurate results.
            </Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Enter a domain (e.g., example.com)"
                placeholderTextColor="#aaa"
                value={domain}
                onChangeText={setDomain}
              />
            </View>
            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
              disabled={loading}
            >
              <Text style={styles.submitButtonText}>
                {loading ? "Fetching..." : "Submit"}
              </Text>
            </TouchableOpacity>

            {/* Display CAA Records if available */}
            {caaRecords && caaRecords.length > 0 && (
              <View style={styles.resultsContainer}>
                <Text style={styles.resultsTitle}>CAA Records:</Text>
                {caaRecords.map((record, index) => (
                  <View key={index} style={styles.resultItem}>
                    <Text>{`Flags: ${record.flag}`}</Text>
                    <Text>{`Tag: ${record.tag}`}</Text>
                    <Text>{`Value: ${record.value}`}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Display error message if no records are found */}
            {errorMessage && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{errorMessage}</Text>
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
    marginBottom: 10,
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
    lineHeight: 20,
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
  queryContainer: {
    backgroundColor: "#EAF6FF",
    borderRadius: 10,
    padding: 20,
    borderWidth: 1.5,
    borderColor: "#87ceeb",
  },
  queryTitle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#002D62",
  },
  queryDescription: {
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
  submitButton: {
    backgroundColor: "#007BFF",
    paddingVertical: 12,
    borderRadius: 15,
    alignItems: "center",
  },
  submitButtonText: {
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
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 3,
  },
  errorContainer: {
    marginTop: 20,
    padding: 10,
    backgroundColor: "#f8d7da",
    borderRadius: 8,
  },
  errorText: {
    color: "#721c24",
    fontSize: 16,
    textAlign: "center",
  },
});

export default CAAScreen;

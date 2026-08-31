import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { ptrLookup } from "../services/api"; // Assuming ptrLookup is defined in your api.js
import { LinearGradient } from "expo-linear-gradient"; // Import LinearGradient

const PTRScreen = () => {
  const [selectedType, setSelectedType] = useState("domain"); // Default to "Domain name"
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleScan = async () => {
    if (!inputValue.trim()) {
      setResult("Please enter a valid IP or domain.");
      return;
    }

    setLoading(true);
    try {
      const data = await ptrLookup(inputValue, selectedType === "ip"); // Assuming ptrLookup accepts IP or domain
      setResult(data.message || "No PTR record found.");
    } catch (error) {
      setResult("Error performing lookup.");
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
              PTR Records: A Gateway for Phishing Scams
            </Text>
            <Text style={styles.description}>
              PTR (Pointer) Records, often used in DNS lookups, can
              unintentionally serve as a gateway for phishing scams. By
              exploiting misconfigured or spoofed PTR records, attackers can
              mask their identity and trick users into falling for malicious
              schemes.
            </Text>
            <TouchableOpacity style={styles.guidelinesButton}>
              <Text style={styles.guidelinesButtonText}>User Guidelines</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Input and Scan Section */}
        <LinearGradient
          colors={["#eedc82", "#ffd300", "#DAA520"]}
          style={styles.section}
        >
          <View>
            <Text style={styles.inputTitle}>
              Enter {selectedType === "domain" ? "Domain Name" : "IP Address"}
            </Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={selectedType}
                onValueChange={(itemValue) => setSelectedType(itemValue)}
                style={styles.picker}
              >
                <Picker.Item label="Domain Name" value="domain" />
                <Picker.Item label="IP Address" value="ip" />
              </Picker>
            </View>
            <TextInput
              style={styles.input}
              placeholder={`e.g., ${
                selectedType === "domain" ? "user@example.com" : "192.168.1.1"
              }`}
              placeholderTextColor="#aaa"
              value={inputValue}
              onChangeText={setInputValue}
              multiline={true}
              numberOfLines={4}
            />
            <TouchableOpacity style={styles.scanButton} onPress={handleScan}>
              <Text style={styles.scanButtonText}>Scan</Text>
            </TouchableOpacity>

            {/* Loading Indicator and Result */}
            {loading ? (
              <ActivityIndicator size="large" color="#0000ff" />
            ) : (
              <Text>
                <Text style={styles.resultTitle}>PTR Record: </Text>
                {result}
              </Text>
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
  scanContainer: {
    backgroundColor: "#EAF6FF",
    borderRadius: 10,
    padding: 20,
    borderWidth: 1.5,
    borderColor: "#87ceeb",
  },
  inputTitle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#002D62",
  },
  pickerContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    marginBottom: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#CCCCCC",
  },
  picker: {
    height: 50,
    color: "#2d3748",
  },
  input: {
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#CCCCCC",
    marginBottom: 20,
    textAlignVertical: "top",
    padding: 15,
    fontSize: 14,
    color: "#333333",
    backgroundColor: "#FFFFFF",
  },
  scanButton: {
    backgroundColor: "#007BFF",
    paddingVertical: 12,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
  },
  scanButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2d3748",
  },
});

export default PTRScreen;

import React, { Component } from "react";
import { View, Text, StyleSheet, StatusBar, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient"; // Import LinearGradient

export class features extends Component {
  render() {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#001F3F" />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>SCAM SLEUTH</Text>
        </View>

        {/* Key Features Section */}
        <LinearGradient
          colors={["#003366", "#002244"]} // Gradient colors
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientContainer}
        >
          <ScrollView contentContainerStyle={styles.scrollContent}>
            <Text style={styles.sectionTitle}>Key Features</Text>

            <View style={styles.featureItem}>
              <Text style={styles.featureTitle}>🔒 Trusted Tools</Text>
              <Text style={styles.featureDescription}>
                Access trusted open-source tools used by professionals globally.
              </Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureTitle}>🎯 Attacker Focused</Text>
              <Text style={styles.featureDescription}>
                Simulate real-world security events from an attacker’s
                perspective.
              </Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureTitle}>🌐 Know Your Network</Text>
              <Text style={styles.featureDescription}>
                Discover and protect your network with advanced intelligence.
              </Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureTitle}>🛠️ Experience</Text>
              <Text style={styles.featureDescription}>
                Over thousands of scans performed during testing phase by
                multiple remote users
              </Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureTitle}>🔍 Find the Problem</Text>
              <Text style={styles.featureDescription}>
                Identify issues, mitigate risks, and retest to ensure a secure
                system.
              </Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureTitle}>⚡ Performance</Text>
              <Text style={styles.featureDescription}>
                Fast, optimized scanning with no installation or maintenance
                required.
              </Text>
            </View>
          </ScrollView>
        </LinearGradient>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#001F3F", // Dark blue background
  },
  header: {
    backgroundColor: "#000036", // Slightly lighter dark tone
    padding: 16,
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "#FFD700", // Gold border
  },
  headerTitle: {
    color: "#FFD700", // Gold text
    fontSize: 20,
    fontWeight: "bold",
  },
  scrollContent: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFD700", // Gold color
    marginBottom: 20,
    textAlign: "center",
  },
  featureItem: {
    // backgroundColor: "linear-gradient(45deg, #003366, #002244)", // Blue gradient
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFD700", // Gold text
    marginBottom: 10,
  },
  featureDescription: {
    fontSize: 14,
    color: "#ADD8E6", // Light blue for descriptions
  },
});

export default features;

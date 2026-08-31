import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const AboutUs = () => {
  return (
    <LinearGradient
      colors={["#4169E1", "#1d2951", "#001F3F"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradientContainer}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>About Us</Text>
        <Text style={styles.text}>Welcome to Scam Sleuth</Text>
        <Text style={styles.paragraph}>
          Scam Sleuth is a powerful cybersecurity mobile application designed to
          protect users from various social cyber threats, including phishing,
          smishing, URL encoding/decoding, COA analysis, SOA checking, and PTR
          analysis. With increasing digital fraud, our app empowers users to
          analyze suspicious activities and stay safe online.
        </Text>
        <Text style={styles.text}>Our Mission</Text>
        <Text style={styles.paragraph}>
          Our goal is to enhance cybersecurity awareness and provide users with
          real-time tools to detect and prevent cyber scams. We believe that
          online safety should be accessible to everyone, and Scam Sleuth is
          here to simplify threat detection for both individuals and businesses.
        </Text>
        <Text style={styles.text}>Our Vision</Text>
        <Text style={styles.paragraph}>
          By combining technological advancements with human vigilance, we can
          create a more resilient and adaptable cybersecurity landscape. Through
          collaboration, education, and innovative app development, we can build
          a stronger, safer online world for everyone.
        </Text>
        <Text style={styles.text}>How It Works</Text>
        <Text style={styles.paragraph}>
          Scam Sleuth integrates cutting-edge technology using MongoDB, Flask,
          Node.js, and Express.js to deliver accurate cyber threat detection.
          Our app provides real-time alerts, ensuring that users stay protected
          while browsing, messaging, or interacting online.
        </Text>
        <Text style={styles.text}>Why Choose Scam Sleuth?</Text>
        <Text style={styles.paragraph}>
          ● Comprehensive Security: A one-stop solution for multiple cyber
          threat detections. {"\n"}● Fast & Reliable: Uses advanced algorithms
          for quick and precise analysis. {"\n"}● Cross-Platform Availability:
          Available as both a web and mobile application for enhanced
          accessibility. {"\n"}● Community-Driven: We value user feedback and
          continuously improve our features.
        </Text>
        <Text style={styles.text}>Stay Secure, Stay Informed!</Text>
        <Text style={styles.paragraph}>
          At Scam Sleuth, we are committed to building a safer digital world.
          Download the app today and take control of your cybersecurity.
        </Text>

        {/* Visual Stats Section */}
        <View style={styles.statsSection}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>1M+</Text>
            <Text style={styles.statLabel}>Scans</Text>
            <Text style={styles.statLabel}>anually</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>10,000+</Text>
            <Text style={styles.statLabel}>Networks</Text>
            <Text style={styles.statLabel}>protected</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>500+</Text>
            <Text style={styles.statLabel}>Secured</Text>
            <Text style={styles.statLabel}>users</Text>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  container: {
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "gold",
    textAlign: "center",
    marginBottom: 10,
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    color: "gold",
    marginBottom: 5,
  },
  paragraph: {
    fontSize: 16,
    color: "white",
    marginBottom: 15,
    textAlign: "justify",
  },
  statsSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "gold",
  },
  statLabel: {
    fontSize: 16,
    color: "white",
  },
});

export default AboutUs;

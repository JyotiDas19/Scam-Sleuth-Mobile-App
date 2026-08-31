import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
} from "react-native";
import { Dimensions } from "react-native";
const { height } = Dimensions.get("window"); // Get full screen height
import { LinearGradient } from "expo-linear-gradient"; // Import LinearGradient
import { Image } from "react-native";

import { useNavigation } from "@react-navigation/native";
const { width } = Dimensions.get("window"); // Get screen width

const HomePage = () => {
  const navigation = useNavigation();
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Set the StatusBar */}
      <StatusBar barStyle="light-content" backgroundColor="black" />

      {/* Hero Section with Background Image and Header */}
      <View style={styles.heroContainer}>
        <ImageBackground
          source={require("../assets/bg-8.jpg")} // Replace with your image
          style={styles.heroBackground}
          resizeMode="cover"
        >
          {/* Header inside the background */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>SCAM SLEUTH</Text>
          </View>

          {/* Hero Content Centered */}
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Simplify Security Assessment</Text>
            <Text style={styles.heroSubtitle}>
              From attack surface discovery to actionable network intelligence
              for IT & security operations.
            </Text>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate("features")}
            >
              <Text style={styles.primaryButtonText}>Explore Features</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </View>

      {/* Call to Action */}
      <LinearGradient
        colors={["#080808", "#232b2b", "#36454f"]} // Gradient colors
        style={styles.gradientContainer}
      >
        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>
            Start Your Free Security Scan Today!
          </Text>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate("welcome")}
          >
            <Text style={styles.primaryButtonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2025 Team HUMAN CYBORG. All Rights Reserved.
        </Text>
        <Text style={styles.footerText}>
          Devs: Saptarshi, Shibam, Shirin, Shreya, Soham, Srinjay
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#001F3F", // Dark blue background
  },
  contentContainer: {
    flexGrow: 1, // Allows full content height
    justifyContent: "flex-start", // Ensures content starts from the top
  },
  heroContainer: {
    flex: 1,
  },
  heroBackground: {
    width: "100%",
    height: height, // Full screen height
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  header: {
    position: "absolute",
    top: 80, // Keeps it positioned at the top
    left: "50%", // Move the left edge to the center
    transform: [{ translateX: -width * 0.4 }], // Shift it left by half its width
    alignItems: "center",
    paddingVertical: 15,
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Semi-transparent black background
    width: "80%", // Ensures it does not take full width
  },

  headerTitle: {
    // color: "#FFD700", // Gold color for headers
    color: "#fff", // Gold color for headers
    fontSize: 30,
    fontWeight: "bold",
  },
  heroContent: {
    minHeight: 250, // Reduced height
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "rgba(0, 0, 0, 0.6)", // Dark overlay for contrast
    borderRadius: 10, // Optional: Rounded corners
  },
  heroTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  heroSubtitle: {
    color: "#ADD8E6", // Light blue for subtitles
    fontSize: 16,
    textAlign: "center",
    marginVertical: 10,
  },
  primaryButton: {
    backgroundColor: "#FFD700", // Gold button background
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginTop: 20,
  },
  primaryButtonText: {
    color: "#001F3F", // Dark blue text for contrast
    fontSize: 16,
    fontWeight: "bold",
  },
  ctaSection: {
    // backgroundColor: "#080808",
    padding: 30,
    alignItems: "center",
  },
  ctaTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  footer: {
    backgroundColor: "#1e1e2d",
    padding: 16,
    alignItems: "center",
  },
  footerText: {
    color: "#ADD8E6", // Light blue text for the footer
    fontSize: 12,
    textAlign: "center",
    marginVertical: 5,
  },
});

export default HomePage;

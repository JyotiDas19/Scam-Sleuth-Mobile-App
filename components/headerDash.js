import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";

const Header = ({ onMenuPress }) => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Add StatusBar configuration */}
      <StatusBar barStyle="light-content" backgroundColor="transparent" />
      <LinearGradient
        colors={["#001F3F", "#023659"]} // Gradient colors
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerContainer}
      >
        <TouchableOpacity
          style={styles.menuIconContainer}
          onPress={onMenuPress} // Call the function to display the drawer
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>SCAM SLEUTH</Text>
        <TouchableOpacity
          style={styles.bellIconContainer}
          onPress={() => navigation.navigate("Notification")}
        >
          <Text style={styles.bellIcon}>🔔</Text>
        </TouchableOpacity>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 0,
    backgroundColor: "#4c669f", // Match the first color of the gradient
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)", // Subtle separation line
    paddingTop: StatusBar.currentHeight + 15, // Adjust based on the header height
    paddingBottom: 15, // Adjust based on the header height
  },
  headerText: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFD700",
    textShadowColor: "rgba(255, 255, 255, 0.6)", // White shadow with transparency
    textShadowOffset: { width: 2, height: 2 }, // Shadow offset
    textShadowRadius: 4, // Blur radius
  },
  menuIconContainer: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)", // Semi-transparent background
  },
  menuIcon: {
    fontSize: 24,
    color: "#ffffff",
  },
  bellIconContainer: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)", // Semi-transparent background
  },
  bellIcon: {
    fontSize: 24,
    color: "#facc15",
  },
});

export default Header;

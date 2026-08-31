import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ImageBackground,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";

export default function Welcome() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require("../assets/bg-9.jpg")} // Replace with your actual image path
      style={styles.backgroundImage}
    >
      <StatusBar
        backgroundColor="transparent"
        translucent
        barStyle="light-content"
      />
      <View style={styles.container}>
        <View style={styles.topSection}>
          <Text style={styles.logo}>SCAM SLEUTH</Text>
        </View>
        <View style={styles.middleSection}>
          <Text style={styles.welcomeText}>Welcome Back</Text>

          <TouchableOpacity
            style={styles.signInButton}
            onPress={() => navigation.navigate("login")}
          >
            <Text style={styles.signInText}>LOG IN</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.signUpButton}
            onPress={() => navigation.navigate("signup")}
          >
            <Text style={styles.signUpText}>SIGN UP</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.bottomSection}>
          <Text style={styles.socialLoginText}>Login with Social Media</Text>
          <View style={styles.socialIcons}>
            <FontAwesome name="instagram" size={24} color="white" />
            <FontAwesome name="twitter" size={24} color="white" />
            <FontAwesome name="facebook" size={24} color="white" />
            <FontAwesome name="linkedin" size={24} color="white" />
            <FontAwesome name="github" size={24} color="white" />
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  gradientContainer: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 50,
  },
  container: {
    flex: 1,
    width: "100%",
    justifyContent: "space-between",
  },
  topSection: {
    alignItems: "center",
  },
  middleSection: {
    alignItems: "center",
    backgroundColor: "rgba(0,0,0, 0.5)",
    width: "80%",
    alignSelf: "center",
    borderRadius: 30,
  },
  bottomSection: {
    alignItems: "center",
    marginBottom: 30,
  },
  logo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#F9FAFB", // Light gray for better contrast
    marginTop: 80,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 18,
    color: "#ADD8E6",
    marginBottom: 30,
    marginTop: 30,
  },
  signInButton: {
    borderWidth: 1,
    borderColor: "#FFD700", // Golden border
    paddingVertical: 10,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginBottom: 15,
  },
  signInText: {
    color: "#FFD700", // Golden text
    fontSize: 16,
    fontWeight: "bold",
  },
  signUpButton: {
    backgroundColor: "#FFD700",
    paddingVertical: 10,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginBottom: 30,
  },
  signUpText: {
    color: "black",
    fontSize: 16,
    fontWeight: "bold",
  },
  socialLoginText: {
    color: "#F9FAFB",
    marginVertical: 20,
  },
  socialIcons: {
    flexDirection: "row",
    justifyContent: "center",
    width: 120,
    gap: 20,
  },
});

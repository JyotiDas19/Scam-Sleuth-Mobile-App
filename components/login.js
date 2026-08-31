import React, { useState, useContext } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient"; // Import LinearGradient
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserContext } from "../context/userContext";

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setUser } = useContext(UserContext); // Get setUser from UserContext

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Validation Error", "Email and password are required.");
      return;
    }

    try {
      const response = await fetch(
        "https://scam-sleuth-auth-backend.onrender.com/api/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      const result = await response.json();

      if (response.ok) {
        const userResponse = await fetch(
          `https://scam-sleuth-auth-backend.onrender.com/api/user/${email}`
        );
        const userData = await userResponse.json();

        if (userResponse.ok) {
          await AsyncStorage.setItem("user", JSON.stringify(userData)); // Store user in AsyncStorage
          setUser(userData); // Update Global State (UserContext)
        }

        Alert.alert("Success", "Login successful!");
        setEmail("");
        setPassword("");
        navigation.navigate("PersonalUsage");
      } else {
        Alert.alert("Error", result.message || "Invalid login credentials.");
      }
    } catch (error) {
      console.error("Login error:", error);
      Alert.alert("Error", "Unable to log in. Please try again later.");
    }
  };

  return (
    <LinearGradient
      colors={["#4169E1", "#1d2951", "#001F3F"]} // Gradient colors
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.gradientContainer}
    >
      <View style={styles.container}>
        <View style={styles.bottomContainer}>
          <View style={styles.loginContainer}>
            <Text style={styles.title}>Login</Text>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#FFC107" // Brighter Gold for visibility
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#FFC107" // Brighter Gold for visibility
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <Button title="Login" onPress={handleLogin} />
            <Text
              style={styles.link}
              onPress={() => navigation.navigate("signup")}
            >
              Don't have an account? Sign Up
            </Text>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },
  bottomContainer: {
    backgroundColor: "#001F3F", // Dark Blue instead of white
    width: "100%",
    height: "60%",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    alignItems: "center",
    justifyContent: "flex-start",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    paddingTop: 40, // Pushes content upwards
  },
  loginContainer: {
    width: "90%",
    alignItems: "center",
    position: "absolute",
    top: 40, // Moves it further up
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#FFD700", // Golden title
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#FFD700", // Gold border
    backgroundColor: "#001F3F", // Dark Blue Background
    color: "#FFD700", // Gold Text
    padding: 12,
    marginVertical: 20,
    borderRadius: 8,
  },
  link: {
    color: "#FFD700",
    marginTop: 10,
    borderBottomColor: "#FFD700",
    borderBottomWidth: 1,
  },
  loginButton: {
    backgroundColor: "#FFD700", // Gold button
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 10,
  },
  loginButtonText: {
    color: "#001F3F", // Dark Blue Text inside button
    fontWeight: "bold",
  },
});

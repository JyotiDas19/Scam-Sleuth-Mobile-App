import React, { useState, useContext } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient"; // Import LinearGradient

export default function Signup({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [password, setPassword] = useState("");

  const validateInputs = () => {
    if (name.length <= 1) {
      Alert.alert("Validation Error", "Name must be more than 1 character.");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Validation Error", "Please enter a valid email address.");
      return false;
    }
    if (contact.length !== 10 || !/^\d{10}$/.test(contact)) {
      Alert.alert(
        "Validation Error",
        "Contact number must be exactly 10 digits."
      );
      return false;
    }
    if (password.length <= 5) {
      Alert.alert(
        "Validation Error",
        "Password must be more than 5 characters."
      );
      return false;
    }
    return true;
  };

  const handleSignup = async () => {
    if (validateInputs()) {
      try {
        const user = { name, email, contact, password };
        console.log("Sending user data:", user);

        const response = await fetch(
          "https://scam-sleuth-auth-backend.onrender.com/api/signup",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(user),
          }
        );

        const result = await response.json();
        console.log("Response:", result);

        if (response.ok) {
          Alert.alert("Success", "Signup successful!");
          setName("");
          setEmail("");
          setContact("");
          setPassword("");
          navigation.navigate("login");
        } else {
          Alert.alert("Error", result.message || "Something went wrong!");
        }
      } catch (error) {
        console.error("Error during signup:", error);
        Alert.alert("Error", "Unable to sign up. Please try again later.");
      }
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
            <Text style={styles.title}>Sign Up</Text>
            <TextInput
              style={styles.input}
              placeholder="Name"
              placeholderTextColor="#FFC107" // Brighter Gold for visibility
              value={name}
              onChangeText={setName}
            />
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
              placeholder="Contact No."
              placeholderTextColor="#FFC107" // Brighter Gold for visibility
              keyboardType="phone-pad"
              value={contact}
              onChangeText={setContact}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#FFC107" // Brighter Gold for visibility
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            <Button title="Sign Up" onPress={handleSignup} />
            <Text
              style={styles.link}
              onPress={() => navigation.navigate("login")}
            >
              Already have an account? Login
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
    height: "75%",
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
});

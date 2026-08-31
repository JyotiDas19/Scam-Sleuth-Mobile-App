import React, { useState } from "react";
import { Linking } from "react-native";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient"; // Import LinearGradient

const openLinkedIn = (url) => {
  Linking.openURL(url).catch((err) => console.error("Error opening URL:", err));
};

const ContactUsPage = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    if (!name || !phone || !email || !subject || !message) {
      alert("Fill all the details");
      return;
    }

    const scriptURL =
      "https://script.google.com/macros/s/AKfycbx7BHDjFGRErdLQsViiOQpdurCgc74pKcvAapxpMc_qUFOugY74gAJV9cMKc43_0lSo/exec"; // Replace with your actual URL

    try {
      let response = await fetch(scriptURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, subject, message }),
      });

      let result = await response.json();
      if (result.status === "Success") {
        alert("Form Submitted Successfully!");

        // Clear the fields
        setName("");
        setPhone("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        alert("Failed to submit form.");
      }
    } catch (error) {
      alert("Error submitting form. Please try again.");
    }
  };

  return (
    <LinearGradient
      colors={["#00416a", "#23297a", "#000000"]} // Gradient colors
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradientContainer}
    >
      <View>
        <ScrollView contentContainerStyle={styles.container}>
          {/* Header */}
          <View style={styles.headerContainer}>
            <Text style={styles.heading}>Your Security Matters-</Text>
            <Text style={styles.heading}>Talk to Us! 🛡️</Text>
          </View>

          {/* Address and Contact Info */}
          <View style={styles.infoContainer}>
            <View style={styles.teamMembers}>
              <Text style={styles.infoContainerHeading}>
                TEAM MEMBERS{"\n"}
              </Text>

              <Text
                onPress={() =>
                  openLinkedIn(
                    "https://www.linkedin.com/in/saptarshi-ghosh-82278b303"
                  )
                }
                style={styles.link}
              >
                Saptarshi Ghosh
              </Text>

              <Text
                onPress={() =>
                  openLinkedIn(
                    "https://www.linkedin.com/in/shirin-parveen-2695a422b"
                  )
                }
                style={styles.link}
              >
                {"\n"}Shirin Parveen
              </Text>

              <Text
                onPress={() =>
                  openLinkedIn(
                    "https://www.linkedin.com/in/shibam-chakraborty-457702246/"
                  )
                }
                style={styles.link}
              >
                {"\n"}Shibam Chakraborty
              </Text>

              <Text
                onPress={() =>
                  openLinkedIn(
                    "https://www.linkedin.com/in/shreya-ghosh-b273802b5"
                  )
                }
                style={styles.link}
              >
                {"\n"}Shreya Ghosh
              </Text>

              <Text
                onPress={() =>
                  openLinkedIn(
                    "https://www.linkedin.com/in/soham-das-70b195195"
                  )
                }
                style={styles.link}
              >
                {"\n"}Soham Das
              </Text>

              <Text
                onPress={() =>
                  openLinkedIn(
                    "https://www.linkedin.com/in/srinjay-fadikar-580a55282"
                  )
                }
                style={styles.link}
              >
                {"\n"}Srinjay Fadikar
              </Text>
            </View>

            <Text style={styles.contactInfo}>
              <Text style={styles.infoContainerHeading}>
                SOCIALS{"\n"} {"\n"}
              </Text>
              <Text>
                scam-sleuth.com{"\n"} {"\n"}
                scam.sleuth0101@{"\n"}gmail.com
              </Text>
            </Text>
          </View>

          {/* Form */}
          <View style={styles.formGroup}>
            <TextInput
              style={styles.input}
              placeholder="Name"
              placeholderTextColor="#FFF"
              color="#f4c430"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Phone"
              placeholderTextColor="#FFF"
              color="#f4c430"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#FFF"
              color="#f4c430"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={styles.input}
              placeholder="Subject"
              placeholderTextColor="#FFF"
              color="#f4c430"
              keyboardType="default"
              value={subject}
              onChangeText={setSubject}
            />
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Anything else you'd like us to know?"
              placeholderTextColor="#FFF"
              color="#f4c430"
              multiline
              numberOfLines={4}
              value={message}
              onChangeText={setMessage}
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
    backgroundColor: "#F0F8F8",
    position: "relative",
  },
  container: {
    flexGrow: 1,
    padding: 20,
  },
  headerContainer: {
    marginBottom: 20,
    marginLeft: 10,
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#f4c430",
  },
  infoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  infoContainerHeading: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#23297a",
  },
  teamMembers: {
    fontSize: 16,
    lineHeight: 24,
    color: "#192f6a",
    // fontWeight: "bold",
    // textAlign: "center",
    flex: 1,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 25,
    backgroundColor: "#f4f0ec",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
    marginRight: 5,
  },
  contactInfo: {
    fontSize: 16,
    lineHeight: 24,
    color: "#192f6a",
    flex: 1,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 25,
    backgroundColor: "#f4f0ec",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
    // textAlign: "center",
  },
  formGroup: {
    marginVertical: 20,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#AAA",
    fontSize: 16,
    marginBottom: 20,
    paddingVertical: 8,
    color: "#000",
  },
  textArea: {
    textAlignVertical: "top", // Ensures text starts from the top
    height: 100, // Increased height from 100 to 150
    borderBottomWidth: 1,
    borderBottomColor: "#AAA",
    fontSize: 16,
    paddingVertical: 8,
    color: "#000",
  },
  button: {
    backgroundColor: "#f4c430",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#000",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default ContactUsPage;

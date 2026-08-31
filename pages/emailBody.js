import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Button,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient"; // Import LinearGradient

const EmailHealthCheckApp = () => {
  const [email, setEmail] = useState(""); // State for email input
  const [result, setResult] = useState(null); // State for result

  const handleEmailCheck = async () => {
    if (!email) {
      alert("Please enter an email address");
      return;
    }

    try {
      const response = await fetch(
        "https://scam-sleuth-server.onrender.com/api/email-check",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Something went wrong");
        return;
      }

      setResult(data.emailHealth);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to connect to the server.");
    }
  };

  return (
    <LinearGradient
      colors={["#00416a", "#23297a", "#000000"]} // Gradient colors
      style={styles.gradientContainer}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <LinearGradient
          colors={["#eedc82", "#ffd300", "#DAA520"]}
          style={styles.section}
        >
          <View>
            <Text style={styles.title}>
              Email Health Check: Enhancing Communication Security
            </Text>
            <Text style={styles.description}>
              Discover the importance of Email Health Checking in maintaining
              secure and reliable communication. This detailed guide explores
              how checking for MX records, SPF, DKIM, and DMARC can ensure your
              emails are delivered successfully and protected from spoofing and
              phishing attacks. By performing regular email health checks, you
              can identify potential issues, enhance email deliverability, and
              safeguard your organization's communication channels. Stay
              proactive against email threats and fortify your email
              infrastructure with our expert insights today!
            </Text>
            <TouchableOpacity style={styles.guidelinesButton}>
              <Text style={styles.guidelinesButtonText}>User Guidelines</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Analyze Section */}
        <LinearGradient
          colors={["#eedc82", "#ffd300", "#DAA520"]}
          style={styles.section}
        >
          <View>
            <Text style={styles.analyzeTitle}>Email Health Check</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <View style={styles.analyzeButtonWrapper}>
              <Button title="Analyze" onPress={handleEmailCheck} />
            </View>

            {result && (
              <View style={styles.result}>
                <Text style={styles.resultHeader}>Analysis Result:</Text>
                <Text>
                  <Text style={styles.resultContent}>Email: </Text>
                  {result.email}
                </Text>
                <Text>
                  <Text style={styles.resultContent}>Domain: </Text>
                  {result.domain}
                </Text>
                <Text>
                  <Text style={styles.resultContent}>MX Records: </Text>
                  {result.mxRecords.join(", ") || "Not Found"}
                </Text>
                <Text>
                  <Text style={styles.resultContent}>SPF Record: </Text>
                  {result.spfRecord || "Not Found"}
                </Text>
                <Text>
                  <Text style={styles.resultContent}>DMARC Record: </Text>
                  {result.dmarcRecord || "Not Found"}
                </Text>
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
    lineHeight: 22,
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
  analyzeContainer: {
    backgroundColor: "#EAF6FF",
    borderRadius: 10,
    padding: 20,
    borderWidth: 1.5,
    borderColor: "#87ceeb",
  },
  analyzeTitle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#002D62",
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
  result: {
    marginTop: 20,
    backgroundColor: "#e2e8f0",
    padding: 15,
    borderRadius: 10,
  },
  resultHeader: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  resultContent: {
    fontWeight: "bold",
  },
  analyzeButtonWrapper: {
    borderRadius: 30, // Add the desired border radius
    overflow: "hidden", // Ensure the radius is applied to the button
    marginBottom: 20, // Optional spacing
  },
});
export default EmailHealthCheckApp;

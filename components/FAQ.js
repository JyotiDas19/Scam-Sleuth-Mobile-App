import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Animated,
} from "react-native";
import Collapsible from "react-native-collapsible";
import { LinearGradient } from "expo-linear-gradient"; // Import LinearGradient

const FAQScreen = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      question: "How does the URL Encoder/Decoder tool work?",
      answer:
        "The URL Encoder/Decoder tool helps convert special characters in a URL to their encoded or decoded equivalents. This is useful for ensuring that a URL is properly formatted for use in web browsers or for security purposes.",
    },
    {
      question: "Can I use these tools for free, or do I need to sign up?",
      answer:
        "Some tools on our website are available for free with limited functionality, while others may require a paid subscription or registration to access additional features and higher usage limits. Please check the specific tool for details.",
    },
    {
      question: "What should I do if I find a phishing or smishing attempt?",
      answer:
        "If you find a phishing or smishing attempt using our tools, report it to the appropriate authorities, such as your local cybercrime unit or the platform being impersonated. You should also avoid clicking any links or providing any personal information.",
    },
    {
      question: "Are these tools legal to use?",
      answer:
        "Yes, our tools are legal to use for ethical purposes such as personal security, awareness, and network management. However, it is important to use them responsibly and not for malicious activities, such as launching attacks on others or unauthorized data collection.",
    },
    {
      question: "How do I use the DNS record lookup tools effectively?",
      answer:
        "To use the DNS record lookup tools, simply enter the domain name you want to check. Our tools will return the relevant DNS records, such as CAA, SOA, and PTR, and help you monitor your domain’s security, configuration, and authenticity.",
    },
    {
      question: "How accurate are the phishing detection tools?",
      answer:
        "The phishing detection tools are designed to provide high accuracy based on the latest patterns and algorithms. However, they may not catch every phishing attempt, so user discretion is always advised.",
    },
    {
      question: "Do I need technical knowledge to use these tools?",
      answer:
        "Most of our tools are designed to be user-friendly and require no technical knowledge. However, for advanced tools like DNS record lookups, some understanding of domain management might be helpful.",
    },
    {
      question: "What kind of data is stored when I use the tools?",
      answer:
        "We value your privacy. Depending on the tool, we may temporarily store input data to process requests. However, all data is securely handled, and we do not store or share sensitive information.",
    },
    {
      question: "How do I report issues or suggest features?",
      answer:
        "If you encounter any issues or have feature suggestions, you can contact our support team via the 'Contact Us' section on our website. We welcome feedback to improve our tools.",
    },
  ];

  const toggleCollapse = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <LinearGradient
      colors={["#4169E1", "#1d2951", "#001F3F"]} // Gradient colors
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradientContainer}
    >
      <ScrollView style={styles.container}>
        {faqData.map((item, index) => (
          <View key={index} style={styles.faqItem}>
            <TouchableOpacity
              onPress={() => toggleCollapse(index)}
              style={[
                styles.question,
                activeIndex === index ? styles.activeQuestion : null,
              ]}
            >
              <Text style={styles.questionText}>{item.question}</Text>
            </TouchableOpacity>
            <Collapsible collapsed={activeIndex !== index}>
              <View style={styles.answer}>
                <Text style={styles.answerText}>{item.answer}</Text>
              </View>
            </Collapsible>
          </View>
        ))}
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 30,
  },
  faqItem: {
    marginBottom: 16,
    borderRadius: 10,
    backgroundColor: "#1b263b", // Dark Blue background
    shadowColor: "#f4a261", // Gold shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  question: {
    backgroundColor: "#fcc200", // Gold
    padding: 14,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  activeQuestion: {
    backgroundColor: "#fafad2", // Darker gold accent
  },
  questionText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1b263b", // Dark blue text
  },
  answer: {
    padding: 14,
    backgroundColor: "#0d1b2a", // Deep Black-Blue
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  answerText: {
    fontSize: 14,
    color: "#fcc200", // Gold text
    lineHeight: 20,
  },
});

export default FAQScreen;

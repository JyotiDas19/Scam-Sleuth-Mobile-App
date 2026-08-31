import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Button,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

// Import local images
const CAAimage = require("../assets/caa-1.webp");
const SOAimage = require("../assets/soa-1.webp");
const PTRimage = require("../assets/ptr-1.webp");
const EmailBody = require("../assets/email-body-1.webp");

// Card data with navigation targets
const cardData = [
  {
    title: "CAA Records",
    description: "Secure your domain by understanding CAA records.",
    image: CAAimage,
    navigateTo: "CAAPage", // Navigation target
  },
  {
    title: "SOA Records",
    description: "Learn about SOA records and domain hierarchy management.",
    image: SOAimage,
    navigateTo: "SOAPage", // Navigation target
  },
  {
    title: "PTR Records",
    description: "Understand PTR records and their role in reverse DNS.",
    image: PTRimage,
    navigateTo: "PTRPage", // Navigation target
  },
  {
    title: "Email Health Checkup",
    description: "Ensure the email is valid to get accurate results.",
    image: EmailBody,
    navigateTo: "EmailHealthCheckApp", // Navigation target
  },
];

const BusinessUsage = ({ navigation }) => {
  const [selectedCard, setSelectedCard] = useState(null);

  // Handle card press to show/hide details
  const handleCardPress = (index) => {
    setSelectedCard(selectedCard === index ? null : index);
  };

  // Handle scan button press to navigate to the respective screen
  const handleScanPress = (screen) => {
    navigation.navigate(screen); // Navigate to the specified screen
  };

  return (
    <LinearGradient
      colors={["#4169E1", "#1d2951", "#001F3F"]} // Gradient colors
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradientContainer}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.cardContainer}>
          {cardData.map((card, index) => (
            <TouchableOpacity
              key={index}
              style={styles.card}
              onPress={() => handleCardPress(index)}
            >
              <ImageBackground
                source={card.image}
                style={styles.cardBackground}
              >
                {selectedCard === index && <View style={styles.overlay} />}
                <View style={styles.cardContent}>
                  {selectedCard === index && (
                    <View style={styles.cardDetails}>
                      <Text style={styles.cardTitle}>{card.title}</Text>
                      <Text style={styles.cardDescription}>
                        {card.description}
                      </Text>
                      <Button
                        title="Scan"
                        onPress={() => handleScanPress(card.navigateTo)}
                      />
                    </View>
                  )}
                </View>
              </ImageBackground>
            </TouchableOpacity>
          ))}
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
    flexGrow: 1,
    padding: 20,
    paddingTop: 50,
  },
  cardContainer: {
    flex: 1,
  },
  card: {
    width: "100%",
    height: 250,
    marginBottom: 30,
    borderRadius: 15,
    overflow: "hidden",
    elevation: 8, // Shadow on Android
  },
  cardBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.75)", // Black overlay with 75% opacity
    borderRadius: 10,
  },
  cardContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
  },
  cardDetails: {
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  cardDescription: {
    fontSize: 14,
    color: "#fff",
    marginBottom: 25,
  },
});

export default BusinessUsage;

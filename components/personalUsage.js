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
import { LinearGradient } from "expo-linear-gradient"; // Import LinearGradient

// Import local images
const phishingImage = require("../assets/phishing-1.webp");
const smishingImage = require("../assets/smishing-1.webp");
const urlEncodingImage = require("../assets/url-encoding-1.webp");
const GIFImage = require("../assets/GIF-decoder-1.webp");

const cardData = [
  {
    title: "Phishing",
    description: "A fraudulent attempt to obtain sensitive information.",
    image: phishingImage,
    navigateTo: "phishingPage", // Screen to navigate to
  },
  {
    title: "Smishing",
    description: "SMS phishing to steal personal information.",
    image: smishingImage,
    navigateTo: "smishingPage", // Screen to navigate to
  },
  {
    title: "URL Encoding-Decoding",
    description: "Converting data into a format suitable for URLs.",
    image: urlEncodingImage,
    navigateTo: "urlPage", // Screen to navigate to
  },
  {
    title: "GIF Decoding",
    description: "Decoding the hidden data sent via GIFs.",
    image: GIFImage,
    navigateTo: "GIF", // Screen to navigate to
  },
];

const PersonalUsage = ({ navigation }) => {
  const [selectedCard, setSelectedCard] = useState(null);

  const handleCardPress = (index) => {
    setSelectedCard(selectedCard === index ? null : index);
  };

  const handleScanPress = (screen) => {
    navigation.navigate(screen); // Navigate to the specified screen
  };

  return (
    <LinearGradient
      colors={["#00416a", "#23297a", "#000000"]} // Gradient colors
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradientContainer}
    >
      {/* <Text>Personal Usage</Text> */}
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
    paddingTop: 60,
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

export default PersonalUsage;

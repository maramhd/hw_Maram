// Part 1 – Styles in React Native

import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  Button,
  Alert,
} from "react-native";

export default function Part1({ goTo }) {
  const handleReadMore = () => {
    Alert.alert(
      "Read More",
      "This will redirect to the full article in future.",
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Magazine Title */}
      <Text style={styles.title}>Bright Magazine</Text>

      {/* Section Label */}
      <Text style={styles.sectionLabel}>NEWS</Text>

      {/* News Card Component */}
      <View style={styles.card}>
        {/* News Image */}
        <Image
          source={require("./assets/article1.webp")}
          style={styles.image}
        />

        {/* Card Title */}
        <Text style={[styles.cardTitle, styles.bigBlue]}>
          Modern design to shape the future of business
        </Text>

        {/* Article Paragraph */}
        <Text style={styles.paragraph}>
          Smart software is reshaping the future of business, driving companies
          to innovate faster than ever before.
        </Text>

        <Text style={[styles.bigBlue, styles.red]}>
          This news is from the author:
          <Text style={[styles.red, styles.bigBlue]}>{"\n"}Maram Alhaddad</Text>
        </Text>

        {/* Read More Button */}
        <View style={styles.buttonContainer}>
          <Button title="Read More" onPress={handleReadMore} />
        </View>
      </View>

      {/* NEW NAVIGATION BUTTON  */}
      <View style={styles.navigationButton}>
        <Button title="Go to Part 2 (Flex)" onPress={() => goTo("part2")} />
      </View>
    </ScrollView>
  );
}

// Styles

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    paddingHorizontal: 15,
    paddingTop: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111",
    marginBottom: 5,
  },

  sectionLabel: {
    fontSize: 20,
    color: "#4739fd",
    fontWeight: "bold",
    letterSpacing: 2,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#f4efef",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 15,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#222",
  },

  paragraph: {
    fontSize: 14,
    color: "#444",
    lineHeight: 22,
    marginBottom: 15,
  },

  buttonContainer: {
    marginTop: 10,
  },

  navigationButton: {
    marginTop: 10,
    marginBottom: 40,
  },

  bigBlue: {
    color: "#060606",
    fontWeight: "bold",
    fontSize: 22,
  },

  red: {
    color: "red",
  },
});

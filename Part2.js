import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Button,
  Image,
  Alert,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
//لتغير اوضاع شاشة روتيشن الشاشة
export default function Part2({ goTo }) {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Flex Layout</Text>
        </View>
        {/* //اذا الشاشة اعرض من الطول يعرض عمودي //اذا الاشاشة اطول اعلاض مصفوفة */}
        {/* Content */}
        <View
          style={[
            styles.content,
            { flexDirection: isLandscape ? "column" : "row" },
          ]}
        >
          {/* Main Text Block */}
          <View style={[styles.main, { flex: isLandscape ? 1 : 2 }]}>
            <Text style={styles.title}>Pastel Lifestyle Trends</Text>

            <Text style={styles.paragraph}>
              Soft tones. Calm energy. Pastel design brings warmth and elegance
              to any layout.
            </Text>

            <Button
              title="Read More"
              color="#B8E0D2"
              onPress={() =>
                Alert.alert(
                  "Information",
                  "Sufficient information is not available at the moment.",
                )
              }
            />
          </View>

          {/* Image Block */}
          <View style={[styles.side, { flex: 1 }]}>
            <Image source={require("./assets/mag1.jpg")} style={styles.image} />
          </View>
        </View>
        {/* Navigation Buttons */}
        <View style={styles.buttons}>
          <Button
            title="Back to Home"
            color="#B8E0D2"
            onPress={() => goTo("home")}
          />
          <Button
            title="Go to Part 3"
            color="#B8E0D2"
            onPress={() => goTo("part3")}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FDECEF",
  },

  container: {
    flex: 1,
    paddingBottom: 10,
  },

  header: {
    height: 80,
    backgroundColor: "#F7CDE6",
    justifyContent: "center",
    alignItems: "center",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },

  headerText: {
    color: "#333",
    fontSize: 22,
    fontWeight: "bold",
  },

  content: {
    flex: 1,
    padding: 15,
    gap: 10,
  },

  main: {
    backgroundColor: "#FFE5EC",
    padding: 15,
    borderRadius: 15,
    justifyContent: "center",
  },

  side: {
    backgroundColor: "#F7DDE2",
    borderRadius: 15,
    overflow: "hidden", // مهم  حتى ما تطلع الصورة خارج الإطار
  },

  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover", // يجعل الصورة ممدودة من الأعلى والأسفل
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },

  paragraph: {
    fontSize: 14,
    color: "#555",
    marginBottom: 15,
    lineHeight: 20,
  },

  buttons: {
    padding: 20,
    gap: 10,
  },
});

import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState, useRef, useEffect } from "react";
import {
  StyleSheet,
  Text,
  ScrollView,
  View,
  Image,
  Button,
  Alert,
  FlatList,
  Dimensions,
  Animated,
} from "react-native";

export default function Part3({ goTo }) {
  const books = [
    {
      id: "1",
      title: "The Art of Design",
      price: "12.99$",
      img: require("./assets/m1.webp"),
      desc: "A modern guide to creative thinking.",
    },
    {
      id: "2",
      title: "Pastel Magazine",
      price: "7.50$",
      img: require("./assets/m2.webp"),
      desc: "Trendy lifestyle and soft color themes.",
    },
    {
      id: "3",
      title: "Creative Minds",
      price: "15.00$",
      img: require("./assets/m3.jpg"),
      desc: "Inspiration for artists and designers.",
    },
  ];

  const screenWidth = Dimensions.get("window").width;
  const [page, setPage] = useState(0);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Fade-in on mount
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  // Scale animation when scrolling
  const handleScroll = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const newPage = Math.round(offsetX / screenWidth);
    setPage(newPage);

    Animated.spring(scaleAnim, {
      toValue: 1.05,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
      <SafeAreaView style={styles.safe}>
        {/* ScrollView أفقي للكتب */}
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          {books.map((item) => (
            <View
              key={item.id}
              style={[styles.bookCard, { width: screenWidth }]}
            >
              {/* صورة الكتاب مع أنيميشن التكبير */}
              <Animated.Image
                source={item.img}
                style={[
                  styles.bookImage,
                  { transform: [{ scale: scaleAnim }] },
                ]}
              />

              <Text style={styles.bookTitle}>{item.title}</Text>
              <Text style={styles.bookDesc}>{item.desc}</Text>

              <Button
                title="Buy Book"
                color="#B8E0D2"
                onPress={() => Alert.alert("Book Price", item.price)}
              />
            </View>
          ))}
        </ScrollView>

        {/* نقاط التمرير */}
        <View style={styles.dotsContainer}>
          {books.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                { backgroundColor: page === index ? "#B8E0D2" : "#ccc" },
              ]}
            />
          ))}
        </View>

        {/* قائمة معلومات الكتب */}
        <Text style={styles.listTitle}>Book Information</Text>

        <FlatList
          data={books}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.listItem}>
              <Text style={styles.listText}>
                {item.title} — {item.price}
              </Text>
            </View>
          )}
        />

        {/* Navigation */}
        <View style={styles.buttons}>
          <Button
            title="Back to Home"
            color="#B8E0D2"
            onPress={() => goTo("home")}
          />
        </View>
      </SafeAreaView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FDECEF",
  },

  bookCard: {
    alignItems: "center",
    padding: 20,
  },

  bookImage: {
    width: 260,
    height: 190,
    borderRadius: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  bookTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },

  bookDesc: {
    fontSize: 15,
    color: "#666",
    marginBottom: 15,
    textAlign: "center",
    width: "80%",
  },

  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 10,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },

  listTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    textAlign: "center",
  },

  listItem: {
    padding: 12,
    backgroundColor: "#FFF",
    width: "90%",
    alignSelf: "center",
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  listText: {
    fontSize: 16,
    color: "#444",
  },

  buttons: {
    marginTop: 20,
    width: "90%",
    alignSelf: "center",
    gap: 10,
    marginBottom: 20,
  },
});

import React, { useState } from "react";
import { View, Button, StyleSheet } from "react-native";

import Part1 from "./Part1";
import Part2 from "./Part2";
import Part3 from "./Part3";

export default function App() {
  const [screen, setScreen] = useState("home");

  const renderScreen = () => {
    if (screen === "home") return <Part1 goTo={setScreen} />;
    if (screen === "part2") return <Part2 goTo={setScreen} />;
    if (screen === "part3") return <Part3 goTo={setScreen} />;
  };

  return <View style={{ flex: 1 }}>{renderScreen()}</View>;
}

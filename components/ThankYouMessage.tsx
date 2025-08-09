import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function ThankYouMessage() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>🙏 Merci pour votre achat !</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#d1e7dd",
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
  },
  text: {
    color: "#0f5132",
    fontSize: 16,
    fontWeight: "600",
  },
});

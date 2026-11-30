import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export default function TypingIndicator({ name }) {
  if (!name) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.typingText}>
        <Text style={styles.name}>{name}</Text> is typing...
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 4,
    backgroundColor: "transparent",
  },
  typingText: {
    fontSize: 12,
    fontStyle: "italic",
    color: colors.textSecondary,
  },
  name: {
    fontWeight: "bold",
    color: colors.primary,
  },
});

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export default function IndividualChatScreen({ route }) {
  const { chat } = route.params || {};
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chat with {chat?.name || "Friend"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 18,
    color: colors.textPrimary,
  },
});

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";
import { formatUnreadCount } from "../types/chat";

export default function Badge({ count }) {
  const display = formatUnreadCount(count);
  if (!display) return null;

  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{display}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: colors.badge,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 5,
    marginTop: 4,
  },
  badgeText: {
    color: colors.badgeText,
    fontSize: 11,
    fontWeight: "bold",
  },
});

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

const AVATAR_COLORS = [
  "#128C7E",
  "#075E54",
  "#25D366",
  "#34B7F1",
  "#00A884",
  "#6B7C85",
  "#536471",
  "#202C33",
];

function getBackgroundColor(name = "") {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % AVATAR_COLORS.length;
  return AVATAR_COLORS[index];
}

export default function Avatar({ text = "?", name = "", size = 50 }) {
  const bgColor = getBackgroundColor(name || text);
  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bgColor,
        },
      ]}
    >
      <Text style={[styles.avatarText, { fontSize: Math.floor(size * 0.38) }]}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
});

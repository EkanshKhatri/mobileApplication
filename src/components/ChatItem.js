import React from "react";
import { View, Text, Pressable, StyleSheet, Platform } from "react-native";
import Avatar from "./Avatar";
import Badge from "./Badge";
import { colors } from "../theme/colors";
import { getLastMessage } from "../types/chat";

export default function ChatItem({ chat, onPress }) {
  const lastMsg = getLastMessage(chat);

  return (
    <Pressable
      onPress={() => onPress && onPress(chat)}
      android_ripple={{ color: colors.ripple, foreground: false }}
      style={({ pressed }) => [
        styles.container,
        pressed && Platform.OS === "ios" && styles.pressedIos,
      ]}
    >
      <Avatar text={chat.avatar} name={chat.name} size={50} />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={1}>
            {chat.name}
          </Text>
          <Text
            style={[
              styles.time,
              chat.unreadCount > 0 ? styles.timeHighlight : null,
            ]}
          >
            {lastMsg.time}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <Text
            style={[
              styles.lastMessage,
              chat.unreadCount > 0 ? styles.unreadMessage : null,
            ]}
            numberOfLines={1}
          >
            {lastMsg.text}
          </Text>
          <Badge count={chat.unreadCount} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.surface,
  },
  pressedIos: {
    backgroundColor: colors.divider,
  },
  content: {
    flex: 1,
    marginLeft: 14,
    justifyContent: "center",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  time: {
    fontSize: 12,
    color: colors.textMuted,
  },
  timeHighlight: {
    color: colors.accentDark,
    fontWeight: "600",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  lastMessage: {
    fontSize: 14,
    color: colors.textSecondary,
    flex: 1,
    marginRight: 8,
  },
  unreadMessage: {
    color: colors.textPrimary,
    fontWeight: "600",
  },
});

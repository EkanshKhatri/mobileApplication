import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export default function MessageBubble({ message }) {
  const isMe = message.sender === "me";

  return (
    <View style={[styles.bubbleContainer, isMe ? styles.myContainer : styles.theirContainer]}>
      <View
        style={[
          styles.bubble,
          isMe ? styles.myBubble : styles.theirBubble,
        ]}
      >
        <Text style={styles.messageText}>{message.text}</Text>
        <Text style={styles.timeText}>{message.time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bubbleContainer: {
    marginVertical: 3,
    paddingHorizontal: 12,
  },
  myContainer: {
    alignItems: "flex-end",
  },
  theirContainer: {
    alignItems: "flex-start",
  },
  bubble: {
    maxWidth: "80%",
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 6,
    borderRadius: 12,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
  },
  myBubble: {
    backgroundColor: colors.myMessage,
    borderTopRightRadius: 2,
  },
  theirBubble: {
    backgroundColor: colors.theirMessage,
    borderTopLeftRadius: 2,
  },
  messageText: {
    fontSize: 15,
    color: colors.textPrimary,
    lineHeight: 20,
    marginBottom: 2,
  },
  timeText: {
    fontSize: 10,
    color: colors.textMuted,
    alignSelf: "flex-end",
    marginLeft: 16,
  },
});

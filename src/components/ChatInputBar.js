import React from "react";
import {
  View,
  TextInput,
  Pressable,
  Text,
  StyleSheet,
  Platform,
} from "react-native";
import { colors } from "../theme/colors";

export default function ChatInputBar({
  value,
  onChangeText,
  onSend,
  placeholder = "Message",
}) {
  const isSendDisabled = !value.trim();

  return (
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          multiline
          maxLength={1000}
        />
      </View>
      <Pressable
        onPress={() => {
          if (!isSendDisabled) {
            onSend();
          }
        }}
        disabled={isSendDisabled}
        android_ripple={{ color: "rgba(255,255,255,0.3)", borderless: true }}
        style={({ pressed }) => [
          styles.sendButton,
          isSendDisabled && styles.sendDisabled,
          pressed && { opacity: 0.8 },
        ]}
      >
        <Text style={styles.sendIcon}>➤</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: colors.background,
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === "ios" ? 10 : 6,
    minHeight: 44,
    maxHeight: 120,
    marginRight: 6,
    justifyContent: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  input: {
    fontSize: 16,
    color: colors.textPrimary,
    padding: 0,
    margin: 0,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
  },
  sendDisabled: {
    backgroundColor: colors.icon,
    opacity: 0.5,
  },
  sendIcon: {
    color: "#FFFFFF",
    fontSize: 18,
    marginLeft: 2,
  },
});

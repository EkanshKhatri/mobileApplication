import React, { useState, useRef } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";
import MessageBubble from "../components/MessageBubble";
import ChatInputBar from "../components/ChatInputBar";
import { colors } from "../theme/colors";

function getFormattedTime() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function IndividualChatScreen({ route }) {
  const chat = route.params?.chat || {};
  const [messages, setMessages] = useState(chat.messages || []);
  const [inputText, setInputText] = useState("");
  const listRef = useRef(null);
  const headerHeight = useHeaderHeight();

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;

    const newMessage = {
      id: Date.now(),
      sender: "me",
      text: trimmed,
      time: getFormattedTime(),
    };

    // Optimistic UI update
    setMessages((prev) => [...prev, newMessage]);
    setInputText("");

    // Simulated auto-response for standalone Expo demo testing
    setTimeout(() => {
      const replyMessage = {
        id: Date.now() + 1,
        sender: chat.name || "Friend",
        text: `Got your message: "${trimmed}" 👍`,
        time: getFormattedTime(),
      };
      setMessages((prev) => [...prev, replyMessage]);
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? headerHeight : 0}
    >
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item, index) => String(item.id || index)}
        renderItem={({ item }) => <MessageBubble message={item} />}
        contentContainerStyle={styles.listContent}
        onContentSizeChange={() => {
          listRef.current?.scrollToEnd({ animated: true });
        }}
        onLayout={() => {
          listRef.current?.scrollToEnd({ animated: true });
        }}
      />
      <ChatInputBar
        value={inputText}
        onChangeText={setInputText}
        onSend={handleSend}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingVertical: 12,
    flexGrow: 1,
    justifyContent: "flex-end",
  },
});

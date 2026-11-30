import React, { useState, useEffect, useRef } from "react";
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
import TypingIndicator from "../components/TypingIndicator";
import { socketService } from "../services/socketService";
import { chatApi } from "../services/chatApi";
import { storageService } from "../services/storageService";
import { colors } from "../theme/colors";

function getFormattedTime() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function IndividualChatScreen({ route }) {
  const chat = route.params?.chat || {};
  const chatId = chat.id;
  const [messages, setMessages] = useState(chat.messages || []);
  const [inputText, setInputText] = useState("");
  const [typingUser, setTypingUser] = useState(null);
  const listRef = useRef(null);
  const headerHeight = useHeaderHeight();

  useEffect(() => {
    // 1. Fetch remote history if available
    chatApi.getChatById(chatId).then((remote) => {
      if (remote && Array.isArray(remote.messages)) {
        setMessages(remote.messages);
      }
    });

    // 2. Connect WebSocket
    socketService.connect();
    const unsubscribe = socketService.addListener((payload) => {
      if (Number(payload.chatId) !== Number(chatId)) return;

      if (payload.type === "message" && payload.message) {
        setTypingUser(null);
        setMessages((prev) => [...prev, payload.message]);
        storageService.appendMessageToChat(chatId, payload.message);
      }

      if (payload.type === "typing") {
        setTypingUser(payload.from);
        setTimeout(() => setTypingUser(null), 3000);
      }
    });

    return () => {
      unsubscribe();
      socketService.disconnect();
    };
  }, [chatId]);

  const handleInputChange = (text) => {
    setInputText(text);
    socketService.sendTyping(chatId);
  };

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;

    const sentOverWs = socketService.sendMessage(chatId, trimmed);

    // If WebSocket is not connected or in standalone demo mode, update locally
    if (!sentOverWs) {
      const newMessage = {
        id: Date.now(),
        sender: "me",
        text: trimmed,
        time: getFormattedTime(),
      };
      setMessages((prev) => [...prev, newMessage]);
      storageService.appendMessageToChat(chatId, newMessage);

      // Local fallback auto-responder
      setTimeout(() => {
        setTypingUser(chat.name);
        setTimeout(() => {
          setTypingUser(null);
          const replyMessage = {
            id: Date.now() + 1,
            sender: chat.name || "Friend",
            text: `Reply to: "${trimmed}"`,
            time: getFormattedTime(),
          };
          setMessages((prev) => [...prev, replyMessage]);
          storageService.appendMessageToChat(chatId, replyMessage);
        }, 1200);
      }, 600);
    }

    setInputText("");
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
      <TypingIndicator name={typingUser} />
      <ChatInputBar
        value={inputText}
        onChangeText={handleInputChange}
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

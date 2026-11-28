import React, { useState, useRef } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  StatusBar,
} from "react-native";
import MessageBubble from "../components/MessageBubble";
import { colors } from "../theme/colors";

export default function IndividualChatScreen({ route }) {
  const chat = route.params?.chat || {};
  const [messages, setMessages] = useState(chat.messages || []);
  const listRef = useRef(null);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item, index) => String(item.id || index)}
        renderItem={({ item }) => <MessageBubble message={item} />}
        contentContainerStyle={styles.listContent}
        onContentSizeChange={() => {
          listRef.current?.scrollToEnd({ animated: false });
        }}
        onLayout={() => {
          listRef.current?.scrollToEnd({ animated: false });
        }}
      />
    </View>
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

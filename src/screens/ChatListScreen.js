import React, { useState, useEffect, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  StatusBar,
} from "react-native";
import ChatItem from "../components/ChatItem";
import SearchBar from "../components/SearchBar";
import initialChats from "../data/chats.json";
import { chatApi } from "../services/chatApi";
import { storageService } from "../services/storageService";
import { colors } from "../theme/colors";

export default function ChatListScreen({ navigation, onSelectChat }) {
  const [chats, setChats] = useState(initialChats);
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    loadChats();
  }, []);

  const loadChats = async () => {
    const result = await chatApi.getChats();
    if (result && result.data && result.data.length > 0) {
      setChats(result.data);
      setIsOffline(result.fromCache);
    } else {
      setChats(initialChats);
    }
  };

  const filteredChats = useMemo(() => {
    if (!searchQuery.trim()) return chats;
    const query = searchQuery.toLowerCase();
    return chats.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        (c.messages &&
          c.messages[c.messages.length - 1]?.text.toLowerCase().includes(query))
    );
  }, [chats, searchQuery]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadChats();
    setRefreshing(false);
  };

  const handleChatPress = async (chat) => {
    if (chat.unreadCount > 0) {
      chatApi.markAsRead(chat.id);
      const updated = await storageService.markChatAsRead(chat.id);
      if (updated) setChats(updated);
    }

    if (navigation) {
      navigation.navigate("IndividualChat", {
        chat: { ...chat, unreadCount: 0 },
      });
    } else if (onSelectChat) {
      onSelectChat(chat);
    }
  };

  const renderSeparator = () => <View style={styles.separator} />;

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      {isOffline && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>Offline Mode • Cached Data</Text>
        </View>
      )}
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

      <FlatList
        data={filteredChats}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ChatItem chat={item} onPress={handleChatPress} />
        )}
        ItemSeparatorComponent={renderSeparator}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.secondary]}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No conversations found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  offlineBanner: {
    backgroundColor: "#FFF3CD",
    paddingVertical: 4,
    alignItems: "center",
  },
  offlineText: {
    fontSize: 12,
    color: "#856404",
    fontWeight: "500",
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginLeft: 80,
  },
  emptyContainer: {
    padding: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 15,
    color: colors.textMuted,
  },
});

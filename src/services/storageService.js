import AsyncStorage from "@react-native-async-storage/async-storage";

const CHATS_STORAGE_KEY = "@chatpulse_chats_v1";
const SETTINGS_STORAGE_KEY = "@chatpulse_settings_v1";

export const storageService = {
  /**
   * Save entire chats list to AsyncStorage
   */
  async saveChats(chats) {
    try {
      const jsonValue = JSON.stringify(chats);
      await AsyncStorage.setItem(CHATS_STORAGE_KEY, jsonValue);
      return true;
    } catch (e) {
      console.warn("Error saving chats to storage:", e);
      return false;
    }
  },

  /**
   * Retrieve cached chats from AsyncStorage
   */
  async getChats() {
    try {
      const jsonValue = await AsyncStorage.getItem(CHATS_STORAGE_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      console.warn("Error loading chats from storage:", e);
      return null;
    }
  },

  /**
   * Mark a specific chat as read locally
   */
  async markChatAsRead(chatId) {
    try {
      const current = await this.getChats();
      if (!current) return false;
      const updated = current.map((c) =>
        c.id === chatId ? { ...c, unreadCount: 0 } : c
      );
      await this.saveChats(updated);
      return updated;
    } catch (e) {
      console.warn("Error marking chat read:", e);
      return false;
    }
  },

  /**
   * Append a message to a cached chat
   */
  async appendMessageToChat(chatId, message) {
    try {
      const current = await this.getChats();
      if (!current) return false;
      const updated = current.map((c) => {
        if (c.id === chatId) {
          const messages = [...(c.messages || []), message];
          return { ...c, messages };
        }
        return c;
      });
      await this.saveChats(updated);
      return updated;
    } catch (e) {
      console.warn("Error appending message to storage:", e);
      return false;
    }
  },

  /**
   * Save user app settings
   */
  async saveSettings(settings) {
    try {
      await AsyncStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify(settings)
      );
      return true;
    } catch (e) {
      console.warn("Error saving settings:", e);
      return false;
    }
  },

  /**
   * Get user app settings
   */
  async getSettings() {
    try {
      const jsonValue = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      console.warn("Error getting settings:", e);
      return null;
    }
  },
};

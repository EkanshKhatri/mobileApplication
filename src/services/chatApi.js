import { API_CONFIG } from "../config/api";
import { storageService } from "./storageService";

export const chatApi = {
  /**
   * Fetch chats from backend REST API with offline cache fallback
   */
  async getChats() {
    try {
      const response = await fetch(`${API_CONFIG.getBaseUrl()}/chats`, {
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error(`HTTP error ${response.status}`);
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        await storageService.saveChats(data);
        return { data, fromCache: false };
      }
    } catch (err) {
      console.log("Server unreachable, falling back to local storage:", err.message);
    }

    const cached = await storageService.getChats();
    return { data: cached, fromCache: true };
  },

  /**
   * Fetch complete message history for a chat
   */
  async getChatById(chatId) {
    try {
      const response = await fetch(`${API_CONFIG.getBaseUrl()}/chats/${chatId}`);
      if (response.ok) {
        return await response.json();
      }
    } catch (err) {
      console.log("Could not fetch remote chat:", err.message);
    }
    return null;
  },

  /**
   * Mark chat as read on backend
   */
  async markAsRead(chatId) {
    try {
      await fetch(`${API_CONFIG.getBaseUrl()}/chats/${chatId}/read`, {
        method: "POST",
      });
    } catch (err) {
      console.log("Could not sync read status:", err.message);
    }
  },
};

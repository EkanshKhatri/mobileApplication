import { API_CONFIG } from "../config/api";

export class SocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Set();
    this.lastTypingTime = 0;
  }

  connect() {
    try {
      const url = API_CONFIG.getWsUrl();
      this.socket = new WebSocket(url);

      this.socket.onopen = () => {
        console.log("WebSocket connected to", url);
      };

      this.socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this.notifyListeners(data);
        } catch (e) {
          console.warn("WS parse error:", e);
        }
      };

      this.socket.onerror = (err) => {
        console.log("WebSocket notice (backend might be offline):", err.message || "Disconnected");
      };

      this.socket.onclose = () => {
        console.log("WebSocket closed");
      };
    } catch (err) {
      console.warn("Socket connect error:", err);
    }
  }

  disconnect() {
    if (this.socket) {
      try {
        this.socket.close();
      } catch {}
      this.socket = null;
    }
  }

  sendMessage(chatId, text) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ type: "send", chatId, text }));
      return true;
    }
    return false;
  }

  sendTyping(chatId) {
    const now = Date.now();
    if (now - this.lastTypingTime > 2000) {
      this.lastTypingTime = now;
      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
        this.socket.send(JSON.stringify({ type: "typing", chatId }));
      }
    }
  }

  addListener(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notifyListeners(data) {
    this.listeners.forEach((fn) => {
      try {
        fn(data);
      } catch (e) {
        console.error("Listener error:", e);
      }
    });
  }
}

export const socketService = new SocketService();

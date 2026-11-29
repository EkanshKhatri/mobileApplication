import { Platform } from "react-native";

// For Android Emulator use 10.0.2.2, for physical device set your Wi-Fi LAN IP (e.g. 192.168.1.x)
const DEFAULT_HOST = Platform.OS === "android" ? "10.0.2.2" : "localhost";
const PORT = 3001;

export const API_CONFIG = {
  host: DEFAULT_HOST,
  port: PORT,
  getBaseUrl() {
    return `http://${this.host}:${this.port}`;
  },
  getWsUrl() {
    return `ws://${this.host}:${this.port}/ws`;
  },
  setHost(newHost) {
    if (newHost) this.host = newHost;
  },
};

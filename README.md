# ChatPulse — Mobile Application (Android / Expo)

A full-featured mobile chat application built with **React Native** and **Expo**, optimized for Android devices. The app starts from first principles and integrates offline caching, stack & bottom tab navigation, RESTful synchronization, and live bi-directional WebSockets with an auto-replying SQLite server.

---

## 📱 Features

- **Android Optimized**:
  - Native ripple touch interactions (`android_ripple`).
  - Notch and navigation bar safe area handling (`react-native-safe-area-context`).
  - Adaptive Android keyboard handling without layout jumping (`KeyboardAvoidingView`).
  - Custom dark WhatsApp-style status bar.
- **Performant Chat List**:
  - Windowed, memory-efficient scrolling with `FlatList`.
  - Search filtering across contact names and recent message snippets.
  - Pull-to-refresh (`RefreshControl`).
  - Dynamic avatar generation based on initials and name color hashing.
  - Unread count pill badges (`Badge`).
- **Interactive Messaging**:
  - Distinct message bubbles for incoming vs outgoing messages.
  - Multiline expandable input bar with auto-scrolling to newest message.
  - Optimistic UI updates with instant feedback.
- **Offline Persistence**:
  - Local caching with `@react-native-async-storage/async-storage`.
  - Seamless offline mode fallback when network/server is unavailable.
- **Navigation Flow**:
  - Bottom tab navigation (`Chats`, `Profile`, `Settings`).
  - Native stack screen transitions (`slide_from_right`).
- **Real-Time Backend (`server/`)**:
  - Express.js REST API for chat and message queries.
  - SQLite (`better-sqlite3`) database pre-seeded with conversation history.
  - WebSocket (`ws`) server for broadcasting messages and live typing indicators.
  - Simulated bot auto-responder allowing complete interactive testing with a single phone.

---

## 🏗️ Architecture & Project Structure

```
Mobile_application/
├── App.js                         # Application entrypoint & SafeAreaProvider
├── app.json                       # Expo configuration with Android package & adaptive icons
├── package.json                   # Mobile dependencies and run scripts
├── assets/                        # Android icons and splash assets
├── src/
│   ├── components/                # Reusable UI widgets
│   │   ├── Avatar.js              # Initials-based avatar with hashed background colors
│   │   ├── Badge.js               # Unread count badge
│   │   ├── ChatInputBar.js        # Multiline chat input with send button
│   │   ├── ChatItem.js            # Single conversation row with ripple effect
│   │   ├── MessageBubble.js       # Incoming/Outgoing chat bubble styling
│   │   ├── SearchBar.js           # Search filter component
│   │   └── TypingIndicator.js     # Real-time typing status pill
│   ├── config/
│   │   └── api.js                 # Centralized REST & WebSocket network configuration
│   ├── data/
│   │   └── chats.json             # Seed mock dataset
│   ├── navigation/
│   │   ├── AppNavigator.js        # Native Stack Navigator (MainTabs -> IndividualChat)
│   │   └── TabNavigator.js        # Bottom Tab Navigator (Chats, Profile, Settings)
│   ├── screens/
│   │   ├── ChatListScreen.js      # Main conversations list screen
│   │   ├── IndividualChatScreen.js# Active conversation screen
│   │   ├── ProfileScreen.js       # User profile details
│   │   └── SettingsScreen.js      # App preferences & cache management
│   ├── services/
│   │   ├── chatApi.js             # REST API service with offline fallback
│   │   ├── socketService.js       # Live WebSocket connection & events
│   │   └── storageService.js      # AsyncStorage offline persistence
│   ├── theme/                     # Design tokens (colors, spacing, typography)
│   └── types/
│       └── chat.js                # Data contracts and format helpers
└── server/                        # Standalone backend server
    ├── server.js                  # Express + WebSocket server
    ├── db.js                      # SQLite database operations & seeds
    ├── reset.js                   # Instant database reset utility
    └── package.json               # Server dependencies
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** (v18+)
- **Expo Go** app installed on your Android phone (or an Android Emulator running via Android Studio).

### 2. Run the Mobile App
```bash
# Clone the repository
git clone https://github.com/EkanshKhatri/Mobile_application.git
cd Mobile_application

# Install dependencies
npm install

# Start the Expo development server for Android
npm run android
# Or scan the QR code using Expo Go:
npx expo start
```

### 3. Run the Backend Server (Optional for Live Messaging)
In a separate terminal:
```bash
cd server
npm install
npm start
```
The server will log your LAN IP address:
```
Server listening on port 3001
From Android / phone: http://192.168.1.X:3001/chats   ws://192.168.1.X:3001/ws
```

> **Note for Android Testing:**
> - **Android Emulator**: Uses `10.0.2.2:3001` (configured by default).
> - **Physical Android Phone**: Update `src/config/api.js` with your computer's local Wi-Fi IP (e.g., `192.168.1.15`).

---

## 🛠️ Step-by-Step Commit History

Built progressively across 2 days in 15 distinct modular commits:

1. `chore: initialize Expo React Native app with Android configuration and project structure`
2. `feat(core): setup mobile styling system, themes, and responsive typography`
3. `feat(data): add chat mock datasets and data schemas`
4. `feat(ui): implement ChatItem component with avatar, badges, and Android ripple feedback`
5. `feat(screens): implement ChatList screen with optimized FlatList and pull-to-refresh`
6. `feat(navigation): configure React Navigation native stack and screen routes`
7. `feat(screens): implement IndividualChat screen with message bubbles and layout`
8. `feat(chat): add chat input bar with Android KeyboardAvoidingView and multiline support`
9. `feat(chat): implement local message sending and optimistic UI updates`
10. `feat(storage): integrate AsyncStorage service for offline caching and read state`
11. `feat(tabs): add BottomTabs navigator with Settings and Profile screens`
12. `feat(server): setup standalone chat backend with Express, SQLite, and WebSockets`
13. `feat(api): connect mobile app to backend REST API with offline fallback`
14. `feat(realtime): add WebSocket service for live messaging and typing indicator`
15. `docs: add comprehensive project documentation and Android run instructions`

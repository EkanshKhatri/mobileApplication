# ChatPulse Backend Server (REST + WebSocket + SQLite)

A lightweight Node.js backend for real-time chat operations on mobile devices.

## Features
- **REST API**: List chats, load conversation message history, mark chats as read.
- **WebSocket Gateway**: Bi-directional live messaging (`send`) and typing indicator (`typing`).
- **Auto-Responder Bot**: Emulates two-way interactive chats without requiring two physical devices.
- **SQLite Database**: Seeded from `data/chats.json` with instant reset scripts.

## Running the Server
```bash
cd server
npm install
npm start
```

## Resetting Database
```bash
npm run reset
```

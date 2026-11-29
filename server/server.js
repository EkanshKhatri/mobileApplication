import express from "express";
import cors from "cors";
import http from "node:http";
import os from "node:os";
import { WebSocketServer } from "ws";
import {
  seedIfEmpty,
  listChats,
  getChat,
  addMessage,
  setUnread,
  chatExists,
} from "./db.js";

const PORT = Number(process.env.PORT) || 3001;
const AUTO_REPLY = process.env.AUTO_REPLY !== "false";

seedIfEmpty();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) =>
  res.json({
    ok: true,
    name: "ChatPulse API Server",
    endpoints: ["/chats", "/chats/:id", "ws://<host>:" + PORT + "/ws"],
  })
);

app.get("/chats", (_req, res) => res.json(listChats()));

app.get("/chats/:id", (req, res) => {
  const chat = getChat(Number(req.params.id));
  if (!chat) return res.status(404).json({ error: "Chat not found" });
  res.json(chat);
});

app.post("/chats/:id/read", (req, res) => {
  const id = Number(req.params.id);
  if (!chatExists(id)) return res.status(404).json({ error: "Chat not found" });
  setUnread(id, 0);
  res.json({ ok: true });
});

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: "/ws" });

function broadcast(obj) {
  const msg = JSON.stringify(obj);
  for (const client of wss.clients) {
    if (client.readyState === 1) client.send(msg);
  }
}

wss.on("connection", (socket) => {
  socket.on("message", (raw) => {
    let data;
    try {
      data = JSON.parse(String(raw));
    } catch {
      return;
    }

    if (data.type === "typing") {
      const chat = getChat(Number(data.chatId));
      broadcast({
        type: "typing",
        chatId: Number(data.chatId),
        from: chat ? chat.name : "Someone",
      });
      return;
    }

    if (data.type === "send") {
      const chatId = Number(data.chatId);
      const text = String(data.text || "").trim();
      if (!text || !chatExists(chatId)) return;

      const time = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      const saved = addMessage(chatId, "me", text, time);
      broadcast({ type: "message", chatId, message: saved });

      if (AUTO_REPLY) {
        setTimeout(() => {
          const chat = getChat(chatId);
          const from = chat ? chat.name : "Friend";
          broadcast({ type: "typing", chatId, from });

          setTimeout(() => {
            const replyTime = new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            });
            const replyMsg = addMessage(
              chatId,
              from,
              `Echo reply: "${text}"`,
              replyTime
            );
            broadcast({ type: "message", chatId, message: replyMsg });
          }, 1500);
        }, 1000);
      }
    }
  });
});

function getLocalIp() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === "IPv4" && !net.internal) return net.address;
    }
  }
  return "localhost";
}

server.listen(PORT, "0.0.0.0", () => {
  const ip = getLocalIp();
  console.log(`Server listening on port ${PORT}`);
  console.log(`From Android / phone: http://${ip}:${PORT}/chats   ws://${ip}:${PORT}/ws`);
});

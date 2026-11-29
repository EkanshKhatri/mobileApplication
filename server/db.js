import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, "chat.db");
const SEED_FILE = path.join(__dirname, "data", "chats.json");

export const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS chats (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    avatar TEXT NOT NULL,
    unreadCount INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    chatId INTEGER NOT NULL,
    sender TEXT NOT NULL,
    text TEXT NOT NULL,
    time TEXT NOT NULL,
    FOREIGN KEY(chatId) REFERENCES chats(id)
  );
`);

export function seedIfEmpty() {
  const count = db.prepare("SELECT COUNT(*) AS c FROM chats").get().c;
  if (count > 0) return false;

  if (!fs.existsSync(SEED_FILE)) {
    console.warn("No seed file found at", SEED_FILE);
    return false;
  }

  const data = JSON.parse(fs.readFileSync(SEED_FILE, "utf-8"));
  const insertChat = db.prepare(
    "INSERT INTO chats (id, name, avatar, unreadCount) VALUES (@id, @name, @avatar, @unreadCount)"
  );
  const insertMsg = db.prepare(
    "INSERT INTO messages (chatId, sender, text, time) VALUES (?, ?, ?, ?)"
  );

  const tx = db.transaction((chats) => {
    for (const c of chats) {
      insertChat.run({
        id: c.id,
        name: c.name,
        avatar: c.avatar,
        unreadCount: c.unreadCount || 0,
      });
      if (Array.isArray(c.messages)) {
        for (const m of c.messages) {
          insertMsg.run(c.id, m.sender, m.text, m.time);
        }
      }
    }
  });

  tx(data);
  return true;
}

export function listChats() {
  const chats = db.prepare("SELECT * FROM chats ORDER BY id ASC").all();
  const getLast = db.prepare(
    "SELECT * FROM messages WHERE chatId = ? ORDER BY id DESC LIMIT 1"
  );
  return chats.map((c) => {
    const last = getLast.get(c.id);
    return {
      ...c,
      messages: last ? [last] : [],
    };
  });
}

export function getChat(id) {
  const chat = db.prepare("SELECT * FROM chats WHERE id = ?").get(id);
  if (!chat) return null;
  const messages = db
    .prepare("SELECT * FROM messages WHERE chatId = ? ORDER BY id ASC")
    .all(id);
  return { ...chat, messages };
}

export function addMessage(chatId, sender, text, time) {
  const info = db
    .prepare(
      "INSERT INTO messages (chatId, sender, text, time) VALUES (?, ?, ?, ?)"
    )
    .run(chatId, sender, text, time);

  return {
    id: Number(info.lastInsertRowid),
    chatId,
    sender,
    text,
    time,
  };
}

export function setUnread(id, count) {
  db.prepare("UPDATE chats SET unreadCount = ? WHERE id = ?").run(count, id);
}

export function chatExists(id) {
  return !!db.prepare("SELECT id FROM chats WHERE id = ?").get(id);
}

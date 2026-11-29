import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, "chat.db");

if (fs.existsSync(DB_PATH)) {
  fs.unlinkSync(DB_PATH);
  console.log("Deleted existing chat.db");
}

const { seedIfEmpty } = await import("./db.js");
seedIfEmpty();
console.log("Re-seeded chat.db successfully.");

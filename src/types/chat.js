/**
 * @typedef {Object} Message
 * @property {number} id - Unique identifier
 * @property {string} sender - 'me' or contact name
 * @property {string} text - Message content
 * @property {string} time - Formatted timestamp (e.g. '09:02 AM')
 */

/**
 * @typedef {Object} Chat
 * @property {number} id - Conversation ID
 * @property {string} name - Contact or Group name
 * @property {string} avatar - Initials or avatar symbol
 * @property {number} unreadCount - Number of unread messages
 * @property {Message[]} messages - Ordered list of messages
 */

export function getLastMessage(chat) {
  if (!chat || !chat.messages || chat.messages.length === 0) {
    return { text: "No messages yet", time: "" };
  }
  return chat.messages[chat.messages.length - 1];
}

export function formatUnreadCount(count) {
  if (!count || count <= 0) return null;
  return count > 99 ? "99+" : String(count);
}

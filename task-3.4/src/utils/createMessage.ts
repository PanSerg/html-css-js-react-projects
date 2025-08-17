import type { ChatMessage } from "../redux/slices/chatSlice";

export function sendMessage(sender: "X" | "0", text: string): ChatMessage {
  return {
    id: crypto.randomUUID(),
    sender,
    text,
    timestamp: Date.now(),
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

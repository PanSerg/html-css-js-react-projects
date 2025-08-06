import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

export interface ChatMessage {
  id: string;
  sender: "X" | "0";
  text: string;
  timestamp: number;
  time: string;
}

interface ChatState {
  messages: ChatMessage[];
}

const initialState: ChatState = {
  messages: [],
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    sendMessage: (
      state,
      action: PayloadAction<{ sender: "X" | "0"; text: string }>
    ) => {
      const now = new Date();
      const formattedTime = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      const newMessage: ChatMessage = {
        sender: action.payload.sender,
        text: action.payload.text,
        timestamp: Date.now(),
        time: formattedTime,
        id: crypto.randomUUID(),
      };

      state.messages.push(newMessage);
    },
    clearChat: (state) => {
      state.messages = [];
    },
    resetChat: () => ({ messages: [] }),
  },
});

export const { sendMessage, clearChat, resetChat } = chatSlice.actions;
export default chatSlice.reducer;

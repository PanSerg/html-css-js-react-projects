import React, { useState } from "react";
import { sendMessage, type ChatMessage } from "../../redux/slices/chatSlice";
import { useDispatch } from "react-redux";
import {
  ChatWrapper,
  MessageItem,
  MessagesList,
  InputRow,
  Input,
  Button,
} from "./gameChat.styled";

interface ChatProps {
  messages: ChatMessage[];
  player: "X" | "0";
}

const Chat: React.FC<ChatProps> = ({ messages, player }) => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleSend = () => {
    if (text.trim()) {
      dispatch(sendMessage({ sender: player, text }));
      setText("");
    }
  };

  return (
    <ChatWrapper>
      <MessagesList>
        {messages.map((msg) => (
          <MessageItem key={msg.id} $isOwn={msg.sender === player}>
            {msg.text}
          </MessageItem>
        ))}
      </MessagesList>
      <InputRow>
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Message"
        />
        <Button onClick={handleSend}>Send</Button>
      </InputRow>
    </ChatWrapper>
  );
};

export default Chat;

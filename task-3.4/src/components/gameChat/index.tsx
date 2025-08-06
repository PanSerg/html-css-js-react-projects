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
  TimeMessage,
  MessageText,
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <ChatWrapper>
      <MessagesList>
        {messages.map((msg) => (
          <MessageItem key={msg.id} $isOwn={msg.sender === player}>
            <MessageText>{msg.text}</MessageText>
            <TimeMessage>{msg.time}</TimeMessage>
          </MessageItem>
        ))}
      </MessagesList>
      <InputRow>
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message"
        />
        <Button onClick={handleSend}>Send</Button>
      </InputRow>
    </ChatWrapper>
  );
};

export default Chat;

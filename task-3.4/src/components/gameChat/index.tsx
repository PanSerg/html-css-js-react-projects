import React, { useEffect, useState, useRef } from "react";
import { useDispatch } from "react-redux";
import sendIcon from "../../assets/SendIcon.svg";
import { sendMessage } from "../../utils/createMessage";
import { addMessage } from "../../redux/slices/chatSlice";
import type { ChatMessage } from "../../redux/slices/chatSlice";
import circleIcon from "../../assets/circle.svg";
import crossIcon from "../../assets/cross.svg";
import {
  ChatWrapper,
  MessageItem,
  MessagesList,
  InputRow,
  Input,
  InputWrapper,
  TimeMessage,
  MessageText,
  PlayerHeader,
  PlayerIcon,
  PlayerName,
  PlayerIconWrapper,
} from "./gameChat.styled";

interface ChatProps {
  messages: ChatMessage[];
  player: "X" | "0";
}

const Chat: React.FC<ChatProps> = ({ messages, player }) => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (text.trim()) {
      const message = sendMessage(player, text);
      dispatch(addMessage(message));
      setText("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <ChatWrapper>
      <PlayerHeader>
        <PlayerIconWrapper>
          <PlayerIcon
            src={player === "0" ? circleIcon : crossIcon}
            alt="Player icon"
          />
        </PlayerIconWrapper>
        <PlayerName>Player {player === "0" ? "2" : "1"}</PlayerName>
      </PlayerHeader>
      <MessagesList>
        {messages.map((msg) => (
          <MessageItem key={msg.id} $isOwn={msg.sender === player}>
            <MessageText>{msg.text}</MessageText>
            <TimeMessage>{msg.time}</TimeMessage>
          </MessageItem>
        ))}
        <div ref={bottomRef} />
      </MessagesList>
      <InputRow>
        <InputWrapper>
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message"
          />
          <img
            src={sendIcon}
            onClick={handleSend}
            style={{
              position: "absolute",
              right: "30px",
              top: "35%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              width: "24px",
              height: "24px",
            }}
            alt="Send"
          />
        </InputWrapper>
      </InputRow>
    </ChatWrapper>
  );
};

export default Chat;

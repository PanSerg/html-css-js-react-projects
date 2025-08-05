import styled from "styled-components";

export const ChatWrapper = styled.div`
  width: 300px;
  height: 200px;
  background-color: #222;
  border-radius: 8px;
  padding: 10px;
  margin-top: 28px;
  color: white;
`;

export const InputRow = styled.div`
  display: flex;
  gap: 5px;
`;

export const Input = styled.input`
  flex: 1;
  padding: 6px 8px;
  border-radius: 4px;
  border: none;
`;

export const Button = styled.button`
  padding: 6px 10px;
  background-color: #00ae1c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
`;

interface MessageItemProps {
  $isOwn: boolean;
}

export const MessageItem = styled.div<MessageItemProps>`
  background-color: ${({ $isOwn }) => ($isOwn ? "#00ae1c" : "#737373")};
  align-self: ${({ $isOwn }) => ($isOwn ? "flex-end" : "flex-start")};
  padding: 6px 10px;
  border-radius: 6px;
  color: #fff;
  max-width: 60%;
  margin-bottom: 4px;
`;

export const MessagesList = styled.div`
  flex: 1;
  overflow-y: auto;
  margin-bottom: 10px;
`;

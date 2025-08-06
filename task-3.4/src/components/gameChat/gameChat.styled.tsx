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

export const MessagesList = styled.div`
  flex: 1;
  overflow-y: auto;
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const MessageItem = styled.div<MessageItemProps>`
  position: relative;
  background-color: ${({ $isOwn }) => ($isOwn ? "#00ae1c" : "#737373")};
  align-self: ${({ $isOwn }) => ($isOwn ? "flex-end" : "flex-start")};
  padding: 0px 12px 18px 12px;
  border-radius: 6px;
  color: #fff;
  max-width: 70%;
  word-break: break-word;
  margin-bottom: 4px;
`;

export const TimeMessage = styled.span`
  position: absolute;
  right: 8px;
  bottom: 4px;
  font-family: Inter;
  font-weight: 400;
  font-size: 12px;
  line-height: 0.75;
`;

export const MessageText = styled.span`
  font-family: Inter;
  font-weight: 400;
  font-size: 16px;
  line-height: 0.8;
`;

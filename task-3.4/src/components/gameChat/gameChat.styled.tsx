import styled from "styled-components";

export const ChatWrapper = styled.div`
  width: 380px;
  height: 100%;
  max-height: 100%;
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
  width: 360px;
  height: 30px;
  background-color: #8b8b8b;
  flex: 1;
  padding: 6px 8px;
  border-radius: 4px;
  border: 1px solid #8b8b8b;

  &::placeholder {
    color: #ffffff;
  }
`;

export const InputWrapper = styled.div`
  position: relative;
  flex: 1;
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
  max-height: 300px;
  scrollbar-width: thin;
  scrollbar-color: #ccc transparent;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #ccc;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-track {
    background-color: transparent;
  }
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
  text-align: inherit;
`;

export const PlayerHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 40px;
  background-color: #222222;
  border: 1px solid #454545;
`;

export const PlayerIcon = styled.img`
  width: 16px;
  height: 16px;
`;

export const PlayerName = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
`;

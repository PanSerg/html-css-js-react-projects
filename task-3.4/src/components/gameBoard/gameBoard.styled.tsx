import styled from "styled-components";

export const GameBoardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 28px;
  position: relative;
  margin-top: 30px;
`;

export const StatusText = styled.div`
  color: #ef9919;
  margin-bottom: 18px;
  font-family: "Inter", sans-serif;
  font-weight: 500;
  font-size: 32px;
  line-height: 100%;
  letter-spacing: -0.3px;
  text-align: center;
  vertical-align: middle;
  position: absolute;
  top: -30px;
  white-space: nowrap;
`;

export const BoardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 100px);
  grid-template-rows: repeat(3, 100px);
  width: 300px;
  height: 300px;
  margin-top: 32px;
  border-radius: 10px;
  overflow: hidden;
  border-collapse: collapse;
  border: 1px solid black;
`;

export const CellButton = styled.button`
  width: 100px;
  height: 100px;
  font-family: "Inter", sans-serif;
  font-weight: 700;
  font-size: 48px;
  background-color: #333;
  color: #ef9919;
  border: 1px solid #555;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  border-top: none;
  border-left: none;

  &:hover:not(:disabled) {
    background-color: #444;
  }

  &:disabled {
    background-color: #222;
    cursor: default;
  }
`;

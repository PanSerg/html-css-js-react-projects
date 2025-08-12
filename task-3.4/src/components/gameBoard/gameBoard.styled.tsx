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
  position: absolute;
  margin-bottom: 18px;
  font-family: "Inter", sans-serif;
  font-weight: 500;
  font-size: 32px;
  line-height: 100%;
  letter-spacing: -0.3px;
  text-align: center;
  vertical-align: middle;
  top: -30px;
  white-space: nowrap;
  color: #ef9919;
`;

export const BoardGrid = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 100px);
  grid-template-rows: repeat(3, 100px);
  width: 300px;
  height: 300px;
  margin-top: 32px;
  border-radius: 10px;
  // overflow: hidden;
  border-collapse: collapse;
  border: 1px solid black;
`;

export const WinLine = styled.div<{ type: string }>`
  position: absolute;
  background-color: white;
  transform-origin: center;
  ${({ type }) =>
    type === "row0" &&
    `
      top: 50px;
      left: 0;
      width: 100%;
      height: 5px;
    `}
  ${({ type }) =>
    type === "row1" &&
    `
      top: 155px;
      left: 0;
      width: 100%;
      height: 5px;
    `}
  ${({ type }) =>
    type === "row2" &&
    `
      top: 250px;
      left: 0;
      width: 100%;
      height: 5px;
    `}
  ${({ type }) =>
    type === "col0" &&
    `
      top: 0;
      left: 50px;
      width: 5px;
      height: 100%;
    `}
  ${({ type }) =>
    type === "col1" &&
    `
      top: 0;
      left: 155px;
      width: 5px;
      height: 100%;
    `}
  ${({ type }) =>
    type === "col2" &&
    `
      top: 0;
      left: 250px;
      width: 5px;
      height: 100%;
    `}
  ${({ type }) =>
    type === "diag0" &&
    `
      top: 0;
      left: 0;
      width: 5px;
      height: 140%;
      transform: rotate(-45deg);
      transform-origin: top center;
    `}
  ${({ type }) =>
    type === "diag1" &&
    `
      top: 0;
      right: 0;
      width: 5px;
      height: 140%;
      transform: rotate(45deg);
      transform-origin: top center;
    `}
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

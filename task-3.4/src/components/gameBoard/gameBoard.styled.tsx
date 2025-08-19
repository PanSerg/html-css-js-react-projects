import styled from "styled-components";

export const GameBoardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 28px;
  position: relative;
  margin-top: 57px;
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
  margin-top: 32px;

  border-collapse: collapse;
  border: 1px solid black;
  background-color: #313131;
  border-radius: 10px;
  padding: 15px;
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
  background-color: #313131;
  color: #ef9919;
  border: 1px solid #555;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  border-top: none;
  border-left: none;

  &:nth-child(-n + 3) {
    border-top: none;
  }
  &:nth-child(3n + 1) {
    border-left: none;
  }
  &:nth-child(3n) {
    border-right: none;
  }
  &:nth-last-child(-n + 3) {
    border-bottom: none;
  }
`;

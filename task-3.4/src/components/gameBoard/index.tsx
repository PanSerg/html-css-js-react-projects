import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../redux/store";
import { makeMove } from "../../redux/slices/gameSlice";
import {
  GameBoardWrapper,
  StatusText,
  BoardGrid,
  CellButton,
} from "./gameBoard.styled";

interface GameBoardProps {
  player: "X" | "0";
}

const GameBoard: React.FC<GameBoardProps> = ({ player }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { board, currentPlayer, isGameOver, winner } = useSelector(
    (state: RootState) => state.game
  );

  const handleClick = (index: number) => {
    if (!isGameOver && board[index] === null && currentPlayer === player) {
      dispatch(makeMove(index));
    }
  };

  const renderStatusMessage = () => {
    if (isGameOver) {
      if (winner === "Draw") return "Draw!";
      if (winner === player) return "You win!";
      return "You lost!";
    }

    if (board.every((cell) => cell === null)) {
      return player === "X"
        ? "Game started! Wait your opponent."
        : "Game started! Your turn:";
    }

    return currentPlayer === player ? "You turn:" : "Wait your opponent.";
  };

  return (
    <GameBoardWrapper>
      <StatusText>{renderStatusMessage()}</StatusText>
      <BoardGrid>
        {board.map((cell, index) => (
          <CellButton
            key={index}
            onClick={() => handleClick(index)}
            disabled={!!cell || isGameOver || currentPlayer !== player}
          >
            {cell}
          </CellButton>
        ))}
      </BoardGrid>
    </GameBoardWrapper>
  );
};

export default GameBoard;

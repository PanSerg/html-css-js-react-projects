import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../redux/store";
import { makeMove, resetGame } from "../../redux/slices/gameSlice";
import { XIcon, OIcon } from "../../icons/GameIcons";
// import { ReactComponent as XIcon } from "../../assets/XIcon.svg";
// import { ReactComponent as OIcon } from "../../assets/0Icon.svg";
import {
  GameBoardWrapper,
  StatusText,
  BoardGrid,
  CellButton,
  WinLine,
} from "./gameBoard.styled";

interface GameBoardProps {
  player: "X" | "0";
  winnerLine?: string;
}

const GameBoard: React.FC<GameBoardProps> = ({ player }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { board, currentPlayer, isGameOver, winner, winnerLine } = useSelector(
    (state: RootState) => state.game
  );

  const handleClick = (index: number) => {
    if (!isGameOver && board[index] === null && currentPlayer === player) {
      dispatch(makeMove(index));
    }
  };

  useEffect(() => {
    if (isGameOver) {
      const timer = setTimeout(() => {
        dispatch(resetGame());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isGameOver, dispatch]);

  const renderStatusMessage = () => {
    if (isGameOver) {
      if (winner === "Draw") return "Draw!";
      if (winner === player) return "You win!";
      return <span style={{ color: "#FF5620" }}>"You lost!"</span>;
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
            {cell === "X" && <XIcon />}
            {cell === "0" && <OIcon />}
          </CellButton>
        ))}
        {winnerLine && <WinLine type={winnerLine} />}
      </BoardGrid>
    </GameBoardWrapper>
  );
};

export default GameBoard;

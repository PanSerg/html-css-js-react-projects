import React from "react";
import type { RootState } from "../../redux/store";
import { useSelector } from "react-redux";
import GameBoard from "../gameBoard/gameBoard";
import { ScreenWrapper, PlayersRow } from "./gameScreen.styled";

const GameScreen: React.FC = () => {
  const { score } = useSelector((state: RootState) => state.game);

  return (
    <ScreenWrapper>
      <PlayersRow>
        <h3>Player 1</h3>
        <div>
          Score: {score.X} :{score[0]}
        </div>
        <PlayerLabel>Player 2</PlayerLabel>
      </PlayersRow>
      <BoardsRow>
        <GameBoard />
        <GameBoard />
      </BoardsRow>
    </ScreenWrapper>
  );
};

export default GameScreen;

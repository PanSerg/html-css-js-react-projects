import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { checkWinner } from "../../utils/checkWinner";

type Player = "X" | "0";
type Cell = Player | null;

interface GameState {
  board: Cell[];
  currentPlayer: Player;
  winner: Player | "Draw" | null;
  isGameOver: boolean;
  winnerLine: string | null;
  score: {
    X: number;
    "0": number;
  };
}

const initialState: GameState = {
  board: Array(9).fill(null),
  currentPlayer: "X",
  winner: null,
  isGameOver: false,
  winnerLine: null,
  score: {
    X: 0,
    "0": 0,
  },
};

const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    makeMove: (state, action: PayloadAction<number>) => {
      if (state.isGameOver || state.board[action.payload]) return;

      state.board[action.payload] = state.currentPlayer;
      state.currentPlayer = state.currentPlayer === "X" ? "0" : "X";

      const result = checkWinner(state.board);
      if (result) {
        state.isGameOver = true;
        state.winner = result.winner;
        state.winnerLine = result.line;

        if (result.winner === "X" || result.winner === "0") {
          state.score[result.winner]++;
        }
      }
    },
    resetGame: (state) => {
      const nextPlayer =
        state.winner === "X" || state.winner === "0" ? state.winner : "X";

      state.board = Array(9).fill(null);
      state.currentPlayer = nextPlayer;
      state.isGameOver = false;
      state.winner = null;
      state.winnerLine = null;
    },
    resetAll: () => initialState,
  },
});

export const { makeMove, resetGame, resetAll } = gameSlice.actions;
export default gameSlice.reducer;

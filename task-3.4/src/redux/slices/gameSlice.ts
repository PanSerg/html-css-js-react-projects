import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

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
    0: number;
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
    0: 0,
  },
};

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const lineMap: Record<string, string> = {
  "0,1,2": "row0",
  "3,4,5": "row1",
  "6,7,8": "row2",
  "0,3,6": "col0",
  "1,4,7": "col1",
  "2,5,8": "col2",
  "0,4,8": "diag0",
  "2,4,6": "diag1",
};

function checkWinner(
  board: (Player | null)[]
): { winner: Player | "Draw" | null; line: string | null } | null {
  for (const combo of winningLines) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: lineMap[combo.join(",")] };
    }
  }
  if (board.every((cell) => cell)) {
    return { winner: "Draw", line: null };
  }
  return null;
}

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

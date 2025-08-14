type Player = "X" | "0";
type Cell = Player | null;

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

export function checkWinner(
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

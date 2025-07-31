import React from "react";
import GameBoard from "./components/gameBoard/gameBoard";
import GameScreen from "./components/gameScreen/gameScreen";

const App: React.FC = () => {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Score:</h1>
      <GameBoard />
      <GameScreen />
    </div>
  );
};

export default App;

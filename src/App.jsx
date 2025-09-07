import { useState } from "react";
import GameBoard from "./components/GameBoard";
import "./App.css";

function App() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  return (
    <div className="app">
      <header>
        <h1>🃏 Memory Game</h1>
        <h6>Get points by clicking on an image but don't click on any more than once!</h6>
        <div className="scores">
          <p>Score: {score}</p>
          <p>Best Score: {bestScore}</p>
        </div>
      </header>
      <GameBoard score={score} setScore={setScore} setBestScore={setBestScore} />
    </div>
  );
}

export default App;

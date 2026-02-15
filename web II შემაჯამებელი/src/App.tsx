import { useState, useMemo } from "react";
import "./App.css";
import Sidebar from "./components/sidebar";

function App() {
  const [headText, setHeadText] = useState<headTextType>("Guess the number!");
  const [guessedNum, setGuessedNum] = useState<number>();
  const [guessHistory, setGuessHistory] = useState<number[]>([]);
  const [callMemo, setCallMemo] = useState(0);
  const [inpValue, setInpValue] = useState(undefined);

  const randomNum = useMemo(
    () => Math.floor(Math.random() * 100) + 1,
    [callMemo],
  );

  type headTextType =
    | "Guess the number!"
    | "Too low!"
    | "Too high!"
    | "Correct!";

  function handleGuess(randomNumber: number, guess: number) {
    if (guess === randomNumber) {
      setHeadText("Correct!");
    } else if (guess < randomNumber) {
      setHeadText("Too low!");
    } else if (guess > randomNumber) {
      setHeadText("Too high!");
    } else {
      setHeadText("Guess the number!");
    }
  }

  function handleEmptyGuess() {
    if (guessedNum !== undefined) {
      setGuessHistory((prev) => [...prev, guessedNum]);
    } else {
      return;
    }
  }

  return (
    <>
      <Sidebar guessHistory={guessHistory} />
      <h1>{headText}</h1>
      <input
        type="number"
        value={inpValue}
        name="numGuess"
        onChange={(e) => setGuessedNum(Number(e.target.value))}
        disabled={headText === "Correct!" ? true : false}
      />
      <div className="btns">
        <button
          onClick={() => {
            handleGuess(randomNum, guessedNum!);
            handleEmptyGuess();
          }}
          className="guess-btn"
        >
          Guess
        </button>
        <button
          onClick={() => {
            setHeadText("Guess the number!");
            setGuessedNum(undefined);
            setCallMemo((prev) => prev + 1);
            setGuessHistory([]);
            setInpValue(undefined);
          }}
          className="restart-btn"
        >
          Restart
        </button>
      </div>
    </>
  );
}

export default App;

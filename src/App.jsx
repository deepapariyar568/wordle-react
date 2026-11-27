
import React, { useState, useEffect, useCallback } from "react";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import Modal from "./components/Modal";

import {
  getRandomWord,
  VALID_WORDS,
  evaluateGuess
} from "./words";

function App() {
  const [solutionWord, setSolutionWord] = useState(getRandomWord);
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [keyboardColors, setKeyboardColors] = useState({});
  const [message, setMessage] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleKeyPress = useCallback(
    (key) => {
      if (gameStatus !== "IN_PROGRESS") return;

      if (/^[A-Z]$/.test(key)) {
        if (currentGuess.length < 5) {
          setCurrentGuess((previous) => previous + key);
          setMessage("");
        }
        return;
      }

      if (key === "BACKSPACE") {
        setCurrentGuess((previous) => previous.slice(0, -1));
        setMessage("");
        return;
      }

      if (key === "ENTER") {
        if (currentGuess.length !== 5) {
          setMessage("Please enter a 5-letter word.");
          return;
        }

        if (!VALID_WORDS.has(currentGuess)) {
          setMessage("Word not found. Try another word.");
          return;
        }

        const result = evaluateGuess(currentGuess, solutionWord);
        const newGuesses = [...pastGuesses, currentGuess];

        setPastGuesses(newGuesses);
        setCurrentGuess("");
        setMessage("");

        setKeyboardColors((previous) => {
          const updated = { ...previous };

          const priority = {
            absent: 1,
            present: 2,
            correct: 3
          };

          currentGuess.split("").forEach((letter, index) => {
            const newColor = result[index];
            const oldColor = updated[letter];

            if (
              !oldColor ||
              priority[newColor] > priority[oldColor]
            ) {
              updated[letter] = newColor;
            }
          });

          return updated;
        });

        if (currentGuess === solutionWord) {
          setGameStatus("WON");
          setShowModal(true);
        } else if (newGuesses.length === 6) {
          setGameStatus("LOST");
          setShowModal(true);
        }
      }
    },
    [currentGuess, pastGuesses, solutionWord, gameStatus]
  );

  useEffect(() => {
    function handlePhysicalKeyboard(event) {
      if (event.ctrlKey || event.altKey || event.metaKey) {
        return;
      }

      const key = event.key.toUpperCase();

      if (/^[A-Z]$/.test(key)) {
        handleKeyPress(key);
      } else if (event.key === "Backspace") {
        event.preventDefault();
        handleKeyPress("BACKSPACE");
      } else if (event.key === "Enter") {
        event.preventDefault();
        handleKeyPress("ENTER");
      }
    }

    window.addEventListener("keydown", handlePhysicalKeyboard);

    return () => {
      window.removeEventListener("keydown", handlePhysicalKeyboard);
    };
  }, [handleKeyPress]);

  function restartGame() {
    setSolutionWord(getRandomWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
    setKeyboardColors({});
    setMessage("");
    setShowModal(false);
  }

  return (
    <div className="app">
      <header className="header">
        <h1>WORDLE</h1>

        <button
          className="restart-button"
          onClick={restartGame}
          title="Start a new game"
        >
          ↻
        </button>
      </header>

      <main>
        <p className="subtitle">
          Guess the hidden 5-letter word!
        </p>

        <div className="message" role="status">
          {message}
        </div>

        <GameBoard
          pastGuesses={pastGuesses}
          currentGuess={currentGuess}
          solutionWord={solutionWord}
        />

        <Keyboard
          onKeyPress={handleKeyPress}
          keyboardColors={keyboardColors}
        />

        <p className="attempts">
          Attempts: {pastGuesses.length} / 6
        </p>
      </main>

      {showModal && (
        <Modal
          status={gameStatus}
          solution={solutionWord}
          onRestart={restartGame}
        />
      )}
    </div>
  );
}

export default App;

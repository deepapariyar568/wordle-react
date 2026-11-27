
import React from "react";

function Modal({ status, solution, onRestart }) {
  const won = status === "WON";

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>
          {won ? "🎉 Congratulations!" : "😢 Game Over!"}
        </h2>

        <p>
          {won
            ? "You guessed the correct word!"
            : "No chances left! You have used all six attempts."}
        </p>

        {!won && (
          <p>
            Better luck next time!
          </p>
        )}

        <p className="solution">
          The correct word was:
          <strong> {solution}</strong>
        </p>

        <button
          className="play-again"
          onClick={onRestart}
        >
          Play Again
        </button>

      </div>
    </div>
  );
}

export default Modal;


import React from "react";
import Row from "./Row";
import { evaluateGuess } from "../words";

function GameBoard({
  pastGuesses,
  currentGuess,
  solutionWord
}) {
  return (
    <div className="game-board">

      {Array.from({ length: 6 }).map((_, index) => {
        const isPast = index < pastGuesses.length;
        const isCurrent = index === pastGuesses.length;

        const guess = isPast
          ? pastGuesses[index]
          : isCurrent
          ? currentGuess
          : "";

        const colors = isPast
          ? evaluateGuess(guess, solutionWord)
          : [];

        return (
          <Row
            key={index}
            guess={guess}
            colors={colors}
            isCurrent={isCurrent}
          />
        );
      })}

    </div>
  );
}

export default GameBoard;

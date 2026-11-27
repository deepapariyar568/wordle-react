
import React from "react";

const keyboardRows = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"]
];

function Keyboard({ onKeyPress, keyboardColors }) {
  return (
    <div className="keyboard">

      {keyboardRows.map((row, index) => (
        <div className="keyboard-row" key={index}>

          {row.map((key) => {
            const color = keyboardColors[key] || "";

            return (
              <button
                key={key}
                type="button"
                className={`key ${color} ${
                  key.length > 1 ? "wide-key" : ""
                }`}
                onClick={() => onKeyPress(key)}
                aria-label={
                  key === "BACKSPACE" ? "Backspace" : key
                }
              >
                {key === "BACKSPACE" ? "⌫" : key}
              </button>
            );
          })}

        </div>
      ))}

    </div>
  );
}

export default Keyboard;

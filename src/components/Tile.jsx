
import React from "react";

function Tile({ letter, color, isCurrent }) {
  const tileClass = [
    "tile",
    letter ? "filled" : "",
    isCurrent && letter ? "active-tile" : "",
    color
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={tileClass}>
      {letter}
    </div>
  );
}

export default Tile;

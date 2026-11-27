
import React from "react";
import Tile from "./Tile";

function Row({ guess, colors, isCurrent }) {
  return (
    <div className="row">

      {Array.from({ length: 5 }).map((_, index) => (
        <Tile
          key={index}
          letter={guess[index] || ""}
          color={colors[index] || ""}
          isCurrent={isCurrent}
        />
      ))}

    </div>
  );
}

export default Row;

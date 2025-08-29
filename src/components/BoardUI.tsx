import React from "react";
import BoardSquare from "./BoardSquare";
import type { Piece } from "../constants/tetrominos";

const BoardUI = ({ board }: { board: number[][]; currentPiece: Piece }) => {
  return (
    <>
      <div className="grid grid-cols-9 gap-0.5 mx-auto mt-0 w-full max-w-[500px]">
        {board.map((row) =>
          row.map((position, index) => (
            <BoardSquare key={index} fill={position === 1} />
          ))
        )}
      </div>
    </>
  );
};

export default BoardUI;

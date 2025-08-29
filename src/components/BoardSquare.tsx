import React from "react";

const BoardSquare = ({ fill }: { fill: boolean }) => {
  return (
    <div
      className={`border border-black aspect-square  p-5 ${
        fill ? "bg-green-500" : ""
      }`}
    />
  );
};

export default BoardSquare;

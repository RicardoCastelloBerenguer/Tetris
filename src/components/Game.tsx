import React, { useEffect, useMemo, useRef, useState } from "react";
import BoardUI from "./BoardUI";
import {
  checkColissions,
  createPiece,
  mergePieceToBoard,
} from "../utils/tetris";
import type { Piece } from "../constants/tetrominos";

const Game = () => {
  const [board, setBoard] = useState([
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0],
  ]);
  const [currentPiece, setCurrentPiece] = useState<Piece>(() =>
    createPiece("T")
  );
  const [currentTick, setCurrentTick] = useState<number>(0);
  const initialized = useRef(false);

  const moveCurrentPieceY = () => {
    setCurrentPiece((prev) => {
      const canMoveDown = !checkColissions(board, {
        ...currentPiece,
        y: currentPiece.y + 1,
      });

      if (canMoveDown) {
        return { ...prev, y: prev.y + 1 };
      } else {
        fixPieceToBoard(prev);
        return prev;
      }
    });
  };

  const fixPieceToBoard = (piece: Piece) => {
    setBoard((prevBoard) => mergePieceToBoard(prevBoard, piece));
    setCurrentPiece(createPiece("I"));
  };

  const moveCurrentPieceX = (index: number) => {
    const canMoveX = !checkColissions(board, {
      ...currentPiece,
      x: currentPiece.x + index,
    });

    if (canMoveX)
      setCurrentPiece({ ...currentPiece, x: currentPiece.x + index });
  };

  const rotateCurrentPiece = () => {
    let virtualPiece = currentPiece.shape.map((row) => [...row]);

    virtualPiece = virtualPiece[0].map((val, index) =>
      virtualPiece.map((row) => row[index]).reverse()
    );

    setCurrentPiece((prev) => ({
      ...prev,
      shape: virtualPiece,
    }));
  };

  const virtualBoard = useMemo(() => {
    return mergePieceToBoard(board, currentPiece);
  }, [currentPiece, board]);

  useEffect(() => {
    if (initialized.current) return;

    initialized.current = true;

    console.log("first");

    const intervalId = setInterval(() => {
      setCurrentTick((tick) => {
        console.log(tick);
        return tick + 1;
      });
    }, 2000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    console.log("second");
    moveCurrentPieceY();
  }, [currentTick]);

  return (
    <>
      <button
        className="p-10 border hover:cursor-pointer"
        onClick={() => moveCurrentPieceY()}
      >
        MOVER
      </button>
      <button
        className="p-10 border hover:cursor-pointer"
        onClick={() => rotateCurrentPiece()}
      >
        ROTATE
      </button>
      <button
        className="p-10 border hover:cursor-pointer"
        onClick={() => moveCurrentPieceX(-1)}
      >
        Left
      </button>
      <button
        className="p-10 border hover:cursor-pointer"
        onClick={() => moveCurrentPieceX(1)}
      >
        Right
      </button>
      <BoardUI board={virtualBoard} currentPiece={currentPiece} />
    </>
  );
};

export default Game;

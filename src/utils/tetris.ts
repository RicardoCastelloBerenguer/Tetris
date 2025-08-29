import { TETROMINOS, type Piece } from "../constants/tetrominos";

export const createPiece = (pieceType: string) => {
  const createdPiece =
    TETROMINOS[
      Object.keys(TETROMINOS)[
        Math.floor(Math.random() * Object.keys(TETROMINOS).length)
      ]
    ];

  return {
    shape: createdPiece.shape,
    color: createdPiece.color,
    x: Math.floor((6 - createdPiece.shape[0].length) / 2),
    y: 0,
    onBoard: false,
  };
};

export const mergePieceToBoard = (
  board: number[][],
  piece: Piece
): number[][] => {
  const virtualBoard = board.map((row) => [...row]);

  for (let i = 0; i < piece.shape.length; i++) {
    for (let j = 0; j < piece.shape[0].length; j++) {
      if (piece.shape[i][j] === 1) {
        const currentYBoard = i + piece.y;
        const currentXBoard = j + piece.x;

        virtualBoard[currentYBoard][currentXBoard] = 1;
      }
    }
  }

  return virtualBoard;
};

export const checkColissions = (board: number[][], piece: Piece): boolean => {
  const virtualBoard = board.map((row) => [...row]);

  for (let i = 0; i < piece.shape.length; i++) {
    for (let j = 0; j < piece.shape[0].length; j++) {
      if (piece.shape[i][j] === 1) {
        const currentYBoard = i + piece.y;
        const currentXBoard = j + piece.x;

        const isValid =
          currentXBoard >= 0 &&
          currentXBoard < board[0].length &&
          currentYBoard >= 0 &&
          currentYBoard < board.length &&
          virtualBoard[currentYBoard][currentXBoard] != 1;

        if (!isValid) return true;
      }
    }
  }

  return false;
};

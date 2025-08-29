type TetrominoShape = number[][];

export type Piece = {
  shape: TetrominoShape;
  color: string;
  x: number;
  y: number;
  onBoard: boolean;
};

export const TETROMINOS: Record<string, Piece> = {
  I: {
    shape: [[1, 1, 1, 1]],
    color: "cyan",
    x: 0,
    y: 0,
    onBoard: false,
  },
  O: {
    shape: [
      [1, 1],
      [1, 1],
    ],
    color: "yellow",
    x: 0,
    y: 0,
    onBoard: false,
  },
  T: {
    shape: [
      [1, 1, 1],
      [0, 1, 0],
    ],
    color: "purple",
    x: 0,
    y: 0,
    onBoard: false,
  },
  L: {
    shape: [
      [1, 0, 0],
      [1, 1, 1],
    ],
    color: "orange",
    x: 0,
    y: 0,
    onBoard: false,
  },
  J: {
    shape: [
      [0, 0, 1],
      [1, 1, 1],
    ],
    color: "blue",
    x: 0,
    y: 0,
    onBoard: false,
  },
  S: {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
    ],
    color: "green",
    x: 0,
    y: 0,
    onBoard: false,
  },
  Z: {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
    ],
    color: "red",
    x: 0,
    y: 0,
    onBoard: false,
  },
};

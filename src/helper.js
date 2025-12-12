import { boardSize } from "./data.js";

/**
 * Determine if a move is within the boundaries of the board.
 * @param {Array<number>} move
 * @returns {boolean}
 */
export function isValidMove([x, y]) {
  return x >= 0 && x < boardSize && y >= 0 && y < boardSize;
}

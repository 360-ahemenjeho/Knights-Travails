import { moves } from "./data.js";
import { isValidMove } from "./helper.js";

/**
 *
 * @param {Array<number>} start - Start point.
 * @param {Array<number>} end - End point.
 * @returns {Array<Array<number>>} Path to destination.
 */
export function knightMoves(start, end) {
  if (start[0] === end[0] && start[1] === end[1]) {
    return [start];
  }

  console.log("GENESIS...");

  const queue = [{ position: start, path: [start] }];
  const visited = [start];

  while (queue.length > 0) {
    console.log("shifting....");
    const {
      position: [x, y],
      path,
    } = queue.shift();

    if (x === end[0] && y === end[1]) {
      console.log("position");
      console.log([x, y]);
      console.log("path");
      console.log(path);
      return path;
    }

    for (const [offsetX, offsetY] of moves) {
      const newMove = [x + offsetX, y + offsetY];
      if (isValidMove(newMove) && !visited.includes(newMove)) {
        console.log("position");
        console.log(newMove);
        console.log("before ");
        console.log(path);
        console.log("after");
        console.log([...path, newMove]);

        visited.push(newMove);
        queue.push({
          position: newMove,
          path: [...path, newMove],
        });
      }
    }

    console.log(
      "***************************************************************************************************************************",
    );
  }
}

const path = knightMoves([3, 3], [4, 3]);
console.log("Path ");
console.log(path);
console.log(`You made it in ${path.length - 1} moves! Here's your path:`);
path.forEach((square) => console.log(square));

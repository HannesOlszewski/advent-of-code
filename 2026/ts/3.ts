const TREE = "#";

export function partOne(input: string): string {
  const map = input.split("\n");
  let numSquares = 0;

  for (let row = 0; row < map.length - 1; row++) {
    for (let col = 0; col < map[row]!.length - 1; col++) {
      if (map[row]![col]! !== TREE) continue;

      for (let offset = 1; row + offset < map.length && col + offset < map[row]!.length; offset++) {
        const offsetRow = row + offset;
        const offsetCol = col + offset;
        const leftBottom = map[offsetRow]![col]!;
        const topRight = map[row]![offsetCol]!;
        const bottomRight = map[offsetRow]![offsetCol]!;

        if (leftBottom === TREE && topRight === TREE && bottomRight === TREE) {
          numSquares++;
        }
      }
    }
  }

  return numSquares.toString();
}

class Point2D {
  public row;
  public col;

  constructor(row: number, col: number) {
    this.row = row;
    this.col = col;
  }

  public toString() {
    return `${this.row}-${this.col}`;
  }
}

export function partTwo(input: string): string {
  const map = input.split("\n");
  const squares = new Set<string>();

  // find starting point to search from
  for (let row = 0; row < map.length - 1; row++) {
    for (let col = 0; col < map[row]!.length - 1; col++) {
      const firstPoint = new Point2D(row, col);
      if (!isTree(firstPoint, map)) continue;

      // go through possible square sizes (= edge lengths), search for possible squares
      for (let size = 1; size < map.length; size++) {
        // obviously this could be abstracted cleanly, but we only look at squares here, so good enough
        for (let stepsRight = 0; stepsRight <= size; stepsRight++) {
          const stepsDown = size - stepsRight;

          const secondPoint = new Point2D(firstPoint.row + stepsRight, firstPoint.col + stepsDown);
          if (!isTree(secondPoint, map)) continue;

          // rotate search path/edge by 90 degrees
          const thirdPoint = new Point2D(secondPoint.row - stepsDown, secondPoint.col + stepsRight);
          if (!isTree(thirdPoint, map)) continue;

          // rotate search path/edge by 90 degrees
          const fourthPoint = new Point2D(thirdPoint.row - stepsRight, thirdPoint.col - stepsDown);
          if (!isTree(fourthPoint, map)) continue;

          // found a square, yay
          squares.add([firstPoint.toString(), secondPoint.toString(), thirdPoint.toString(), fourthPoint.toString()].sort().join("|"));
        }
      }
    }
  }

  return squares.size.toString();
}

function isTree(p: Point2D, map: string[]): boolean {
  return map[p.row]?.[p.col] === TREE;
}


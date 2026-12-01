export function partOne(input: string): string {
  const idCounts = new Map<number, number>();

  input.split("\n").forEach((numStr) => {
    if (numStr.length === 0) {
      return;
    }

    const id = Number.parseInt(numStr, 10);
    idCounts.set(id, (idCounts.get(id) ?? 0) + 1);
  });

  const topThreeIds = idCounts.entries().toArray().toSorted((a, b) => b[1] - a[1]).slice(0, 3).map((val) => val[0]);

  return topThreeIds.reduce((prev, current) => prev * current, 1).toString();
}

export function partTwo(input: string): string {
  const idCounts = new Map<number, number>();

  input.split("\n").forEach((numStr) => {
    if (numStr.length === 0) {
      return;
    }

    const id = Number.parseInt(numStr, 10);
    idCounts.set(id, (idCounts.get(id) ?? 0) + 1);
  });

  const bottomThreeIds = idCounts.entries().toArray().toSorted((a, b) => a[1] - b[1]).slice(0, 3).map((val) => val[0]);

  return bottomThreeIds.reduce((prev, current) => prev * current, 1).toString();
}


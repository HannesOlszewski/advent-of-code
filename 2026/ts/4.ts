const WILDCARD = "?";

export function partOne(input: string): string {
  let cost = 0;

  for (const line of input.split("\n")) {
    for (let sequenceLength = 1; sequenceLength <= line.length; sequenceLength++) {
      const columns: string[][] = [];
      for (let i = 0; i < sequenceLength; i++) {
        columns.push([]);
      }
      let isOk = true;

      for (let i = 0; i < line.length; i++) {
        const column = i % sequenceLength;
        const color = line[i]!;

        if (color === WILDCARD || columns[column]?.includes(color)) {
          continue;
        }

        columns[column]?.push(color);

        if (columns[column]!.length >= 2) {
          isOk = false;
          break;
        }
      }

      if (isOk) {
        cost += sequenceLength;
        break;
      }
    }
  }

  return cost.toString();
}

export function partTwo(input: string): string {
  return partOne(input.replaceAll("\n", ""));
}


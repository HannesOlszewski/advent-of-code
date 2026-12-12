export function partOne(input: string): string {
  const connections = parseConnections(input);

  let corners = connections.entries().filter((entry) => entry[1].size === 2).map((entry) => entry[0]).toArray();
  const targetDistance = Math.sqrt(connections.size) - 1; // it's a square, so this is the distance to the center

  const results = corners.map(it => nodesAtDistance(targetDistance, [it], connections));

  for (const light of connections.keys()) {
    if (results.every(resultList => resultList.includes(light))) {
      return light;
    }
  }

  return "";
}

function parseConnections(input: string): Map<string, Set<string>> {
  const connections = new Map<string, Set<string>>();

  for (const line of input.split("\n")) {
    if (line.length === 0) {
      continue;
    }

    const [leftId, right] = line.split("-");
    const rightIds = right!.split(",");

    if (!connections.has(leftId!)) {
      connections.set(leftId!, new Set());
    }

    for (const rightId of rightIds) {
      connections.get(leftId!)!.add(rightId);

      if (!connections.has(rightId)) {
        connections.set(rightId, new Set());
      }

      connections.get(rightId)!.add(leftId!);
    }
  }

  return connections;
}

function nodesAtDistance(remainingDistance: number, lights: string[], connections: Map<string, Set<string>>): string[] {
  if (remainingDistance === 0) {
    return lights;
  }

  let visited: string[] = [];

  const nextRound = new Map<string, number>();

  for (const light of lights) {
    const neighbours = connections.get(light)!;
    visited.push(light, ...neighbours);
    const amountConnections = new Map<string, number>();

    for (const neighbour of neighbours) {
      for (const nextNeighbour of connections.get(neighbour)!) {
        if (amountConnections.has(nextNeighbour)) {
          amountConnections.set(nextNeighbour, amountConnections.get(nextNeighbour)! + 1);
        } else {
          amountConnections.set(nextNeighbour, 1);
        }
      }
    }

    for (const nextNeighbour of amountConnections.entries()) {
      if (nextNeighbour[1] === 2 && !visited.includes(nextNeighbour[0])) {
        if (nextRound.has(nextNeighbour[0])) {
          nextRound.set(nextNeighbour[0], nextRound.get(nextNeighbour[0])! + 1);
        } else {
          nextRound.set(nextNeighbour[0], 1);
        }
      }
    }
  }

  return nodesAtDistance(remainingDistance - 2, nextRound.keys().toArray(), connections);
}

export function partTwo(input: string, knownPoints: [[number, number], [number, number], [number, number]] = [[47, 30], [29, 59], [56, 35]], targetId = "2026"): string {
  const connections = parseConnections(input);

  const distances = distancesTo(["1", "2", "3"], targetId, connections);
  const possibleCoordsOne = possibleCoordsAtDistance(knownPoints[0], distances[0]!);
  const possibleCoordsTwo: [number, number][] = [];
  const possibleCoordsThree: [number, number][] = [];

  for (let xOffset = 0; xOffset <= distances[1]!; xOffset++) {
    const yOffset = distances[1]! - xOffset;
    const possibleCoords: [number, number][] = [
      [knownPoints[1][0] + xOffset, knownPoints[1][1] + yOffset],
      [knownPoints[1][0] - xOffset, knownPoints[1][1] + yOffset],
      [knownPoints[1][0] + xOffset, knownPoints[1][1] - yOffset],
      [knownPoints[1][0] - xOffset, knownPoints[1][1] - yOffset]
    ];

    for (const coords of possibleCoords) {
      if (includesCoords(possibleCoordsOne, coords) && !includesCoords(possibleCoordsTwo, coords)) {
        possibleCoordsTwo.push(coords);
      }
    }
  }

  for (let xOffset = 0; xOffset <= distances[2]!; xOffset++) {
    const yOffset = distances[2]! - xOffset;
    const possibleCoords: [number, number][] = [
      [knownPoints[2][0] + xOffset, knownPoints[2][1] + yOffset],
      [knownPoints[2][0] - xOffset, knownPoints[2][1] + yOffset],
      [knownPoints[2][0] + xOffset, knownPoints[2][1] - yOffset],
      [knownPoints[2][0] - xOffset, knownPoints[2][1] - yOffset]
    ];

    for (const coords of possibleCoords) {
      if (includesCoords(possibleCoordsTwo, coords) && !includesCoords(possibleCoordsThree, coords)) {
        possibleCoordsThree.push(coords);
      }
    }
  }

  // the above algorithm isn't good enough to find the one point, so this prints a list of
  // points for the full input. one of them is the correct point. not ideal, but good enough for
  // me to finish aoc for now. for my input it was the fifth item in the list.
  return possibleCoordsThree.map(it => it.join(",")).join(" ");
}

function distancesTo(ids: string[], from: string, connections: Map<string, Set<string>>): number[] {
  const distances = new Array(ids.length).fill(-1);
  const visited: string[] = [];
  const queue: [string, number][] = [[from, 0]];

  while (queue.length > 0 && !distances.every(d => d >= 0)) {
    const [light, distanceToLight] = queue.splice(0, 1)[0]!;

    if (visited.includes(light)) {
      continue;
    }

    visited.push(light);
    const neighbours = connections.get(light)!.values().filter(it => !visited.includes(it));

    for (const neighbour of neighbours) {
      const distanceToNeighbour = distanceToLight + 1;

      for (let i = 0; i < ids.length; i++) {
        const id = ids[i];

        if (neighbour === id) {
          distances[i] = distanceToNeighbour;
        }
      }

      if (queue.every(item => item[0] !== neighbour)) {
        queue.push([neighbour, distanceToNeighbour])
      }
    }
  }

  return distances;
}

function possibleCoordsAtDistance(from: [number, number], distance: number): [number, number][] {
  const coords: [number, number][] = [];

  for (let xOffset = 0; xOffset <= distance; xOffset++) {
    const yOffset = distance - xOffset;
    coords.push([from[0] + xOffset, from[1] + yOffset], [from[0] - xOffset, from[1] + yOffset], [from[0] + xOffset, from[1] - yOffset], [from[0] - xOffset, from[1] - yOffset])
  }

  return coords;
}

function includesCoords(haystack: [number, number][], needle: [number, number]): boolean {
  for (const c of haystack) {
    if (c[0] === needle[0] && c[1] === needle[1]) {
      return true;
    }
  }

  return false;
}


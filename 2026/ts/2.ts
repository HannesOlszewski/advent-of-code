const COLOR_SEQUENCE = "roygbv";
const DOUBLED_SEQUENCE = `${COLOR_SEQUENCE}${COLOR_SEQUENCE}`;

export function partOne(input: string): string {
  let stepsMoved = 0;
  let currentWaypointIndex = 0;
  const movementCosts = COLOR_SEQUENCE.split("").map(
    (from) => COLOR_SEQUENCE.split("").map(
      (to) => {
        const fromIndex = DOUBLED_SEQUENCE.indexOf(from);
        const toIndex = DOUBLED_SEQUENCE.indexOf(to, fromIndex + 1);
        return toIndex - fromIndex;
      }
    )
  );

  for (const nextWaypoint of input.split("")) {
    const nextWaypointIndex = COLOR_SEQUENCE.indexOf(nextWaypoint);
    stepsMoved += (movementCosts[currentWaypointIndex] ?? [])[nextWaypointIndex] ?? 0;
    currentWaypointIndex = nextWaypointIndex;
  }

  return stepsMoved.toString();
}

export function partTwo(input: string): string {
  const movementCosts = COLOR_SEQUENCE.split("").map(
    (from) => COLOR_SEQUENCE.split("").map(
      (to) => {
        const fromIndex = DOUBLED_SEQUENCE.indexOf(from);
        const toIndex = DOUBLED_SEQUENCE.indexOf(to, fromIndex + 1);
        return toIndex - fromIndex;
      }
    )
  );
  const waypointCounts = [0, 0, 0, 0, 0, 0];

  for (const nextWaypoint of input.split("")) {
    const nextWaypointIndex = COLOR_SEQUENCE.indexOf(nextWaypoint);
    waypointCounts[nextWaypointIndex]!++
  }

  let stepsMoved = movementCosts[0]![0]! * waypointCounts[0]!;
  let prevWaypointIndex = 0;

  for (let waypointIndex = waypointCounts.length - 1; waypointIndex > 0; waypointIndex--) {
    if (waypointCounts[waypointIndex] === 0) {
      continue;
    }

    stepsMoved += movementCosts[prevWaypointIndex]![waypointIndex]!;
    stepsMoved += movementCosts[waypointIndex]![waypointIndex]! * (waypointCounts[waypointIndex]! - 1);
    prevWaypointIndex = waypointIndex;
  }

  return stepsMoved.toString();
}


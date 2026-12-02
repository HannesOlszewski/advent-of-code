import * as One from "./1";
import * as Two from "./2";

const days = [
  { id: 1, mod: One, inputPath: "../inputs/1.txt" },
  { id: 2, mod: Two, inputPath: "../inputs/2.txt" },
];

for (const day of days) {
  const input = await Bun.file(day.inputPath).text();

  if ("partOne" in day.mod) {
    console.log(`${day.id}.1 =`, day.mod.partOne(input));
  }

  if ("partTwo" in day.mod) {
    console.log(`${day.id}.2 =`, day.mod.partTwo(input));
  }
}


import * as One from "./1";
import * as Two from "./2";
import * as Three from "./3";

const days = [
  { id: 1, mod: One, inputPath: "../inputs/1.txt" },
  { id: 2, mod: Two, inputPath: "../inputs/2.txt" },
  { id: 3, mod: Three, inputPath: "../inputs/3.txt" },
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


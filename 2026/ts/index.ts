import * as One from "./1";
import * as Two from "./2";
import * as Three from "./3";
import * as Four from "./4";
import * as Five from "./5";
import * as Six from "./6";

const days = [
  { id: 1, mod: One, inputPath: "../inputs/1.txt" },
  { id: 2, mod: Two, inputPath: "../inputs/2.txt" },
  { id: 3, mod: Three, inputPath: "../inputs/3.txt" },
  { id: 4, mod: Four, inputPath: "../inputs/4.txt" },
  { id: 5, mod: Five, inputPath: "../inputs/5.txt" },
  { id: 6, mod: Six, inputPath: "../inputs/6.txt" },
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


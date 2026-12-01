import * as One from "./1";

const days = [
  { id: 1, mod: One, inputPath: "../inputs/1.txt" },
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


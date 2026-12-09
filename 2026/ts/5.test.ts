import { expect, test } from "bun:test";
import { partOne, partTwo } from "./5";

test("day five part one", () => {
  expect(partOne("[9] [*9] [/2] [1->9] [oct] [bksp]")).toBe("4268");
})

test("day five part two", () => {
  expect(partTwo("[9] [*9] [/2] [1->9] [oct] [bksp]")).toBe("35332647");
})

import { expect, test } from "bun:test";
import { partOne, partTwo } from "./1";

const testInput = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`

test("day one part one", () => {
  expect(partOne(testInput)).toBe("186276");
})

test("day one part two", () => {
  expect(partTwo(testInput)).toBe("193050");
})

import { expect, test } from "bun:test";
import { partOne, partTwo } from "./6";

test("day six part one", () => {
  expect(partOne(`7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`)).toBe("6");
})

test("day six part two", () => {
  expect(partTwo(`7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`, [[11, 20], [10, 22], [12, 20]], "7")).toBe("12,22");
})

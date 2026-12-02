import { expect, test } from "bun:test";
import { partOne, partTwo } from "./2";

test("day two part one", () => {
  expect(partOne("roygbv")).toBe("11");
  expect(partOne("vbgyor")).toBe("30");
  expect(partOne("vvvvvv")).toBe("35");
})

test("day two part two", () => {
  expect(partTwo("rybryb")).toBe("32");
  expect(partTwo("vrvbvg")).toBe("33");
  expect(partTwo("groovyyoyo")).toBe("55");
  expect(partTwo("roygbvroygbvroygbv")).toBe("103");
})

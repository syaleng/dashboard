import { describe, it, expect } from "vitest";

describe("CI Failure Demonstration", () => {
  it("should demonstrate a failing test", () => {
    expect(1).toBe(2);
  });
});

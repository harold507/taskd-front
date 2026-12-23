import { describe, it, expect } from "vitest";

describe("TECH-01 frontend smoke test", () => {
  it("Given the test runner, When adding two numbers, Then the result is four", () => {
    expect(2 + 2).toBe(4);
  });
}); 
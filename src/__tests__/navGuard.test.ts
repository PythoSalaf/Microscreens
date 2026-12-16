import { createNavGuard } from "../utils/navGuard";

describe("createNavGuard", () => {
  it("allows the first call", () => {
    const guard = createNavGuard(700, () => 0);
    expect(guard()).toBe(true);
  });

  it("blocks a second call inside the gap", () => {
    let t = 0;
    const guard = createNavGuard(700, () => t);
    expect(guard()).toBe(true);
    t = 300;
    expect(guard()).toBe(false);
  });

  it("allows a call once the gap has passed", () => {
    let t = 0;
    const guard = createNavGuard(700, () => t);
    expect(guard()).toBe(true);
    t = 700;
    expect(guard()).toBe(true);
  });

  it("measures the gap from the last allowed call", () => {
    let t = 0;
    const guard = createNavGuard(700, () => t);
    guard();
    t = 500;
    guard(); // blocked, so it must not restart the timer
    t = 700;
    expect(guard()).toBe(true);
  });
});

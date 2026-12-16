// Returns a function that says "yes" at most once per `gap` milliseconds
export function createNavGuard(gap = 700, now: () => number = Date.now) {
  let last = -Infinity;
  return () => {
    const t = now();
    if (t - last < gap) return false;
    last = t;
    return true;
  };
}

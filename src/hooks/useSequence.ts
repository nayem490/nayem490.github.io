import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

/** Counts up to `length`, one step at a time; `replay` restarts it. */
export function useSequence(length: number, interval = 550) {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduced) return;
    setCount(0);
    const timers = Array.from({ length }, (_, i) =>
      window.setTimeout(() => setCount(i + 1), 350 + i * interval));
    return () => timers.forEach(clearTimeout);
  }, [length, interval, reduced, run]);

  const replay = useCallback(() => setRun((r) => r + 1), []);
  return { count: reduced ? length : count, replay };
}

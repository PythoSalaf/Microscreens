import { FadeIn, FadeInDown, useReducedMotion } from "react-native-reanimated";
import { useSettings } from "../store/useSettings";

export function useMotion() {
  const system = useReducedMotion();
  const override = useSettings((s) => s.reduceMotion);
  return { reduced: system || override, system };
}

// Entrance animation that turns into a short fade when motion is reduced
export function useEntering(delay = 0) {
  const { reduced } = useMotion();
  return reduced
    ? FadeIn.duration(150)
    : FadeInDown.delay(delay).springify().damping(15);
}

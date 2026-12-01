import { useMemo } from "react";
import { useSettings } from "../store/useSettings";
import { buildTheme } from "../theme/themes";

export function useDarkScope() {
  const accent = useSettings((s) => s.accent);
  return useMemo(() => buildTheme("dark", accent), [accent]);
}

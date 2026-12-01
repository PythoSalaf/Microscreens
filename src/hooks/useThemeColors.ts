import { useMemo } from "react";
import { ACCENTS, SURFACES, accentText } from "../theme/palette";
import { useTheme } from "../theme/ThemeProvider";

export function useThemeColors() {
  const { scheme, accent } = useTheme();

  return useMemo(() => {
    const s = SURFACES[scheme];
    const a = ACCENTS[accent];
    return {
      app: s.app,
      card: s.card,
      line: s.line,
      ink: s.ink,
      muted: s.muted,
      faint: s.faint,
      accent: a.hex[500],
      accentText: accentText(scheme, accent),
      gradient: a.gradient,
    };
  }, [scheme, accent]);
}

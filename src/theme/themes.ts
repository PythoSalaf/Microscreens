import { vars } from "nativewind";
import { ACCENTS, AccentId, Scheme, SURFACES, hexToTriplet } from "./palette";

export function buildTheme(scheme: Scheme, accent: AccentId) {
  const s = SURFACES[scheme];
  const a = ACCENTS[accent].hex;
  const dark = scheme === "dark";

  return vars({
    "--app": hexToTriplet(s.app),
    "--card": hexToTriplet(s.card),
    "--subtle": hexToTriplet(s.subtle),
    "--line": hexToTriplet(s.line),
    "--ink": hexToTriplet(s.ink),
    "--body": hexToTriplet(s.body),
    "--muted": hexToTriplet(s.muted),
    "--faint": hexToTriplet(s.faint),
    "--ghost": hexToTriplet(s.ghost),
    "--accent-300": hexToTriplet(dark ? a[300] : a[600]),
    "--accent-400": hexToTriplet(dark ? a[400] : a[600]),
    "--accent-500": hexToTriplet(a[500]),
    "--accent-600": hexToTriplet(dark ? a[600] : a[700]),
  });
}

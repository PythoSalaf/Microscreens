import {
  ReactNode,
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { StyleSheet, View, useColorScheme } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSettings } from "../store/useSettings";
import { AccentId, SURFACES, Scheme } from "./palette";
import { buildTheme } from "./themes";

type ThemeContext = { scheme: Scheme; accent: AccentId };

const Ctx = createContext<ThemeContext>({ scheme: "dark", accent: "indigo" });

export const useTheme = () => useContext(Ctx);

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const mode = useSettings((s) => s.themeMode);
  const accent = useSettings((s) => s.accent);
  const system = useColorScheme();

  const scheme: Scheme =
    mode === "system" ? (system === "light" ? "light" : "dark") : mode;
  const style = useMemo(() => buildTheme(scheme, accent), [scheme, accent]);
  const value = useMemo(() => ({ scheme, accent }), [scheme, accent]);

  // Cross-fade: when the theme flips, cover the screen with the old background and fade it out
  const bg = SURFACES[scheme].app;
  const prev = useRef(bg);
  const [overlay, setOverlay] = useState(bg);
  const fade = useSharedValue(0);

  useLayoutEffect(() => {
    if (prev.current !== bg) {
      setOverlay(prev.current);
      fade.value = 1;
      fade.value = withTiming(0, { duration: 350 });
      prev.current = bg;
    }
  }, [bg]);

  const overlayStyle = useAnimatedStyle(() => ({ opacity: fade.value }));

  return (
    <Ctx.Provider value={value}>
      <View style={style} className="flex-1 bg-app">
        {children}
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            overlayStyle,
            { backgroundColor: overlay },
          ]}
        />
      </View>
    </Ctx.Provider>
  );
}

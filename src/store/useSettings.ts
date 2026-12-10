import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { AccentId, ThemeMode } from "../theme/palette";

export type Density = "comfortable" | "compact";
export type TextSize = "small" | "medium" | "large";

export const TEXT_CLASSES: Record<TextSize, string> = {
  small: "text-xs leading-4",
  medium: "text-sm leading-5",
  large: "text-base leading-6",
};

type SettingsState = {
  defaultTopic: string;
  density: Density;
  textSize: TextSize;
  haptics: boolean;
  themeMode: ThemeMode;
  accent: AccentId;
  reduceMotion: boolean;
  setDefaultTopic: (id: string) => void;
  setDensity: (d: Density) => void;
  setTextSize: (t: TextSize) => void;
  setHaptics: (on: boolean) => void;
  setThemeMode: (m: ThemeMode) => void;
  setAccent: (a: AccentId) => void;
  setReduceMotion: (on: boolean) => void;
};

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      defaultTopic: "top",
      density: "comfortable",
      textSize: "medium",
      haptics: true,
      themeMode: "dark",
      accent: "indigo",
      reduceMotion: false,
      setDefaultTopic: (defaultTopic) => set({ defaultTopic }),
      setDensity: (density) => set({ density }),
      setTextSize: (textSize) => set({ textSize }),
      setHaptics: (haptics) => set({ haptics }),
      setThemeMode: (themeMode) => set({ themeMode }),
      setAccent: (accent) => set({ accent }),
      setReduceMotion: (reduceMotion) => set({ reduceMotion }),
    }),
    {
      name: "settings",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

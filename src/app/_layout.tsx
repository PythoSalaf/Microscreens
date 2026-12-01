import "../../global.css";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import BrandSplash from "../components/BrandSplash";
import { DAY, persister, queryClient } from "../lib/queryClient";
import { useAuth } from "../store/useAuth";
import { SURFACES } from "../theme/palette";
import ThemeProvider, { useTheme } from "../theme/ThemeProvider";

SplashScreen.preventAutoHideAsync();

function AppStack() {
  const token = useAuth((s) => s.token);
  const { scheme } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade",
        contentStyle: { backgroundColor: SURFACES[scheme].app },
      }}
    >
      <Stack.Screen name="index" />

      <Stack.Protected guard={!token}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={!!token}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="story/[id]"
          options={{ animation: "slide_from_bottom", gestureEnabled: true }}
        />
        <Stack.Screen
          name="settings"
          options={{ animation: "slide_from_right" }}
        />
      </Stack.Protected>
    </Stack>
  );
}

export default function Layout() {
  const hydrated = useAuth((s) => s.hydrated);
  const [splashDone, setSplashDone] = useState(false);

  useEffect(() => {
    if (hydrated) SplashScreen.hideAsync();
  }, [hydrated]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <PersistQueryClientProvider
            client={queryClient}
            persistOptions={{ persister, maxAge: DAY, buster: "v1" }}
          >
            <AppStack />
          </PersistQueryClientProvider>

          {hydrated && !splashDone && (
            <BrandSplash onDone={() => setSplashDone(true)} />
          )}
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

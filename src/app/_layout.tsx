import "../../global.css";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { Stack, useRouter } from "expo-router";
import type { ErrorBoundaryProps } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import BrandSplash from "../components/BrandSplash";
import ErrorScreen from "../components/ErrorScreen";
import { DAY, persister, queryClient } from "../lib/queryClient";
import { shouldPersist } from "../lib/persistFilter";
import { useAuth } from "../store/useAuth";
import { usePendingLink } from "../store/usePendingLink";
import { startSavedSync } from "../store/syncSaved";
import { SURFACES } from "../theme/palette";
import ThemeProvider, { useTheme } from "../theme/ThemeProvider";

SplashScreen.preventAutoHideAsync();
startSavedSync();

export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  return <ErrorScreen error={error} onRetry={retry} />;
}

function AppStack() {
  const router = useRouter();
  const token = useAuth((s) => s.token);
  const hydrated = useAuth((s) => s.hydrated);
  const pending = usePendingLink((s) => s.storyId);
  const { scheme } = useTheme();

  // A link arrived while signed out: once signed in, continue to the story
  useEffect(() => {
    if (!hydrated || !token || !pending) return;
    const t = setTimeout(() => {
      const id = usePendingLink.getState().take();
      if (id) router.push({ pathname: "/story/[id]", params: { id } });
    }, 150);
    return () => clearTimeout(t);
  }, [hydrated, token, pending]);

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
            persistOptions={{
              persister,
              maxAge: DAY,
              buster: "v2",
              dehydrateOptions: { shouldDehydrateQuery: shouldPersist },
            }}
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

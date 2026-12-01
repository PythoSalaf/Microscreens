import { Stack } from "expo-router";
import { useThemeColors } from "../../hooks/useThemeColors";

export default function AuthLayout() {
  const c = useThemeColors();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        contentStyle: { backgroundColor: c.app },
      }}
    />
  );
}

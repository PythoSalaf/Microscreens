import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useGuardedRouter } from "../hooks/useGuardedRouter";
import ThemedStatusBar from "../components/ThemedStatusBar";
import { Alert, Pressable, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import ProfileRow from "../components/ProfileRow";
import { useAuth } from "../store/useAuth";
import { useSaved } from "../store/useSaved";
import { useThemeColors } from "../hooks/useThemeColors";

export default function Profile() {
  const user = useAuth((s) => s.user);
  const signOut = useAuth((s) => s.signOut);
  const savedCount = useSaved((s) => s.saved.length);
  const router = useGuardedRouter();
  const replayOnboarding = useAuth((s) => s.replayOnboarding);
  const c = useThemeColors();

  if (!user) return null;

  const initials =
    `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();
  const fullName = `${user.firstName} ${user.lastName}`.trim();

  const confirmSignOut = () => {
    Alert.alert(
      "Sign out?",
      "You'll need to sign in again to read and save stories.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Sign out", style: "destructive", onPress: signOut },
      ],
    );
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-app">
      <ThemedStatusBar />

      <View className="flex-row items-end justify-between px-6 pt-4 pb-6">
        <View>
          <Text className="text-xs font-semibold tracking-widest text-accent-300">
            YOUR ACCOUNT
          </Text>
          <Text
            accessibilityRole="header"
            className="mt-1 text-4xl font-black text-ink"
          >
            Profile
          </Text>
        </View>
        <Pressable
          onPress={() => router.push("/settings")}
          accessibilityRole="button"
          accessibilityLabel="Settings"
          className="items-center justify-center border rounded-full w-11 h-11 bg-card border-line active:opacity-80"
        >
          <Ionicons name="settings-outline" size={22} color="#E2E8F0" />
        </Pressable>
      </View>

      <View className="px-6">
        <Animated.View
          entering={FadeInDown.springify().damping(14)}
          className="items-center mb-8"
        >
          <View className="w-24 h-24 overflow-hidden rounded-full">
            <LinearGradient
              colors={c.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text className="text-3xl font-black text-ink">{initials}</Text>
            </LinearGradient>
          </View>
          <Text className="mt-4 text-2xl font-bold text-ink">{fullName}</Text>
          <Text className="mt-1 text-muted">@{user.username}</Text>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(120).springify().damping(14)}
          className="overflow-hidden border bg-card border-line rounded-3xl"
        >
          <ProfileRow
            icon="person-outline"
            label="Username"
            value={user.username}
          />
          <ProfileRow icon="mail-outline" label="Email" value={user.email} />
          <ProfileRow
            icon="bookmark-outline"
            label="Saved stories"
            value={String(savedCount)}
            last
          />
        </Animated.View>

        <Pressable
          onPress={() => {
            replayOnboarding();
            router.replace("/");
          }}
          className="flex-row items-center justify-center gap-2 mt-8 border rounded-full h-14 border-line bg-card active:opacity-80"
        >
          <Ionicons name="refresh-outline" size={20} color={c.accentText} />
          <Text className="text-base font-semibold text-accent-300">
            Replay onboarding
          </Text>
        </Pressable>

        <Animated.View entering={FadeInDown.delay(240).springify().damping(14)}>
          <Pressable
            onPress={confirmSignOut}
            className="flex-row items-center justify-center gap-2 mt-8 border rounded-full h-14 border-red-500/40 bg-red-500/10 active:opacity-80"
          >
            <Ionicons name="log-out-outline" size={20} color="#F87171" />
            <Text className="text-base font-semibold text-red-400">
              Sign out
            </Text>
          </Pressable>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

import { Ionicons } from "@expo/vector-icons";
import Constants from "expo-constants";
import * as Haptics from "expo-haptics";
import { useGuardedRouter } from "../hooks/useGuardedRouter";
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AccentPicker from "../components/AccentPicker";
import PillSelect from "../components/PillSelect";
import SegmentedControl from "../components/SegmentedControl";
import SettingsRow from "../components/SettingsRow";
import SettingsSection from "../components/SettingsSection";
import ThemedStatusBar from "../components/ThemedStatusBar";
import ToggleSwitch from "../components/ToggleSwitch";
import { TOPICS } from "../data/topics";
import { useHaptics } from "../hooks/useHaptics";
import { useMotion } from "../hooks/useMotion";
import { useThemeColors } from "../hooks/useThemeColors";
import { persister, queryClient } from "../lib/queryClient";
import { useAuth } from "../store/useAuth";
import { useSaved } from "../store/useSaved";
import { TEXT_CLASSES, useSettings } from "../store/useSettings";

const REPO_URL = "https://github.com/PythoSalaf/Microscreens";

export default function Settings() {
  const router = useGuardedRouter();
  const { tap } = useHaptics();
  const { system } = useMotion();
  const { fontScale } = useWindowDimensions();
  const c = useThemeColors();

  const {
    defaultTopic,
    density,
    textSize,
    haptics,
    themeMode,
    accent,
    reduceMotion,
    setDefaultTopic,
    setDensity,
    setTextSize,
    setHaptics,
    setThemeMode,
    setAccent,
    setReduceMotion,
  } = useSettings();

  const version = Constants.expoConfig?.version ?? "1.0.0";

  const clearCache = async () => {
    await persister.removeClient();
    await queryClient.resetQueries();
    Alert.alert("Cache cleared", "Fresh stories will load now.");
  };

  const resetSaved = () =>
    Alert.alert("Remove all saved stories?", "This can't be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: () => useSaved.setState({ saved: [] }),
      },
    ]);

  const replayOnboarding = () =>
    Alert.alert(
      "Replay onboarding?",
      "You'll be signed out and see the welcome screens again.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Replay",
          onPress: () => {
            useAuth.setState({
              token: null,
              user: null,
              seenOnboarding: false,
            });
            router.replace("/");
          },
        },
      ],
    );

  return (
    <SafeAreaView className="flex-1 bg-app">
      <ThemedStatusBar />

      <View className="flex-row items-center px-6 pt-2 pb-4">
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          className="items-center justify-center border rounded-full w-11 h-11 bg-card border-line active:opacity-80"
        >
          <Ionicons name="chevron-back" size={22} color={c.ink} />
        </Pressable>
        <Text
          accessibilityRole="header"
          className="ml-4 text-3xl font-black text-ink"
        >
          Settings
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 8,
          paddingBottom: 40,
        }}
      >
        <SettingsSection title="APPEARANCE">
          <SettingsRow
            icon="contrast-outline"
            title="Theme"
            subtitle="Light, dark, or follow your phone"
            stacked
          >
            <SegmentedControl
              label="Theme"
              options={[
                { value: "light", label: "Light" },
                { value: "dark", label: "Dark" },
                { value: "system", label: "System" },
              ]}
              value={themeMode}
              onChange={(v) => {
                tap();
                setThemeMode(v);
              }}
            />
          </SettingsRow>

          <SettingsRow
            icon="color-palette-outline"
            title="Accent colour"
            subtitle="Tabs, buttons and highlights"
            stacked
            last
          >
            <AccentPicker
              value={accent}
              onChange={(v) => {
                tap();
                setAccent(v);
              }}
            />
          </SettingsRow>
        </SettingsSection>

        <SettingsSection title="FEED" delay={80}>
          <SettingsRow
            icon="pricetag-outline"
            title="Default topic"
            subtitle="The feed opens on this topic"
            stacked
          >
            <PillSelect
              label="Default topic"
              options={TOPICS.map((t) => ({ value: t.id, label: t.label }))}
              value={defaultTopic}
              onChange={(v) => {
                tap();
                setDefaultTopic(v);
              }}
            />
          </SettingsRow>

          <SettingsRow
            icon="albums-outline"
            title="Card density"
            subtitle="How many stories fit on screen"
            stacked
            last
          >
            <SegmentedControl
              label="Card density"
              options={[
                { value: "comfortable", label: "Comfortable" },
                { value: "compact", label: "Compact" },
              ]}
              value={density}
              onChange={(v) => {
                tap();
                setDensity(v);
              }}
            />
          </SettingsRow>
        </SettingsSection>

        <SettingsSection title="READING" delay={160}>
          <SettingsRow
            icon="text-outline"
            title="Reading size"
            subtitle="Comments on the story screen"
            stacked
            last
          >
            <SegmentedControl
              label="Reading size"
              options={[
                { value: "small", label: "Small" },
                { value: "medium", label: "Medium" },
                { value: "large", label: "Large" },
              ]}
              value={textSize}
              onChange={(v) => {
                tap();
                setTextSize(v);
              }}
            />
            <Text className={`mt-4 text-body ${TEXT_CLASSES[textSize]}`}>
              Preview: this is how comments will look on the story screen.
            </Text>
          </SettingsRow>
        </SettingsSection>

        <SettingsSection title="ACCESSIBILITY" delay={240}>
          <SettingsRow
            icon="pulse-outline"
            title="Reduce motion"
            subtitle={
              system
                ? "Already on in your phone's settings"
                : "Fewer animations and effects"
            }
          >
            <ToggleSwitch
              label="Reduce motion"
              value={reduceMotion}
              onChange={(v) => {
                setReduceMotion(v);
                if (v) Haptics.selectionAsync();
              }}
            />
          </SettingsRow>

          <SettingsRow
            icon="text-outline"
            title="System text size"
            subtitle="Change it in your phone's Display settings"
            last
          >
            <Text className="text-muted">{fontScale.toFixed(2)}×</Text>
          </SettingsRow>
        </SettingsSection>

        <SettingsSection title="FEEL" delay={320}>
          <SettingsRow
            icon="phone-portrait-outline"
            title="Haptic feedback"
            subtitle="Vibration on taps and bookmarks"
            last
          >
            <ToggleSwitch
              label="Haptic feedback"
              value={haptics}
              onChange={(v) => {
                setHaptics(v);
                if (v) Haptics.selectionAsync();
              }}
            />
          </SettingsRow>
        </SettingsSection>

        <SettingsSection title="DATA" delay={400}>
          <SettingsRow
            icon="trash-outline"
            title="Clear cached stories"
            subtitle="Frees space and loads fresh data"
            onPress={clearCache}
          />
          <SettingsRow
            icon="bookmark-outline"
            title="Remove all saved stories"
            danger
            onPress={resetSaved}
          />
          <SettingsRow
            icon="refresh-outline"
            title="Replay onboarding"
            subtitle="Signs you out and shows the welcome screens"
            onPress={replayOnboarding}
            last
          />
        </SettingsSection>

        <SettingsSection title="ABOUT" delay={480}>
          <SettingsRow icon="information-circle-outline" title="Version">
            <Text className="text-muted">{version}</Text>
          </SettingsRow>
          <SettingsRow
            icon="logo-github"
            title="Source code"
            subtitle="See how it's built"
            onPress={() => Linking.openURL(REPO_URL)}
            last
          />
        </SettingsSection>

        <Text className="mt-2 text-xs text-center text-faint">
          Day 10 of 50 · Built in public
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

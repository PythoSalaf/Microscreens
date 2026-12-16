import { Pressable, ScrollView, Text, View } from "react-native";

type Props = { error: Error; onRetry: () => void | Promise<void> };

export default function ErrorScreen({ error, onRetry }: Props) {
  return (
    <View className="items-center justify-center flex-1 px-8 bg-slate-950">
      <Text className="mb-4 text-6xl">🛠️</Text>
      <Text
        accessibilityRole="header"
        className="text-2xl font-extrabold text-center text-white"
      >
        Something went wrong
      </Text>
      <Text className="mt-2 text-base leading-6 text-center text-slate-400">
        The app hit an unexpected problem. Your saved stories and settings are
        safe.
      </Text>

      {__DEV__ && (
        <ScrollView className="w-full mt-4 max-h-32">
          <Text selectable className="text-xs text-red-400">
            {error.message}
          </Text>
        </ScrollView>
      )}

      <Pressable
        onPress={onRetry}
        accessibilityRole="button"
        className="mt-8 h-[52px] px-9 rounded-full bg-indigo-500 items-center justify-center active:opacity-80"
      >
        <Text className="text-base font-bold text-white">Try again</Text>
      </Pressable>
    </View>
  );
}

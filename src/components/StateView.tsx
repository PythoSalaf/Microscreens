import { Pressable, Text, View } from "react-native";

type Props = {
  emoji: string;
  title: string;
  body: string;
  action?: string;
  onAction?: () => void;
};

export default function StateView({
  emoji,
  title,
  body,
  action,
  onAction,
}: Props) {
  return (
    <View
      className="items-center justify-center px-10 pt-24"
      accessibilityLiveRegion="polite"
    >
      <Text className="mb-4 text-6xl">{emoji}</Text>
      <Text className="text-xl font-bold text-center text-ink">{title}</Text>
      <Text className="mt-2 text-center text-muted">{body}</Text>
      {action && (
        <Pressable
          onPress={onAction}
          accessibilityRole="button"
          className="items-center justify-center h-12 px-8 mt-6 rounded-full bg-accent-500 active:opacity-80"
        >
          <Text className="font-semibold text-ink">{action}</Text>
        </Pressable>
      )}
    </View>
  );
}

import { Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useEntering } from "../hooks/useMotion";
import { useOpenStory } from "../hooks/useOpenStory";
import { usePrefetchComments } from "../hooks/usePrefetchComments";
import { useSettings } from "../store/useSettings";
import { Story } from "../types/story";
import { storyLabel } from "../utils/a11y";
import BookmarkButton from "./BookmarkButton";

type Props = {
  story: Story;
  index: number;
  showRank?: boolean;
  onRemove?: () => void;
};

export default function StoryCard({
  story,
  index,
  showRank = true,
  onRemove,
}: Props) {
  const { title, domain, points, comments } = story;
  const compact = useSettings((s) => s.density) === "compact";
  const open = useOpenStory();
  const prefetch = usePrefetchComments();
  const entering = useEntering(Math.min(index, 8) * 70);
  const scale = useSharedValue(1);
  const press = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View entering={entering} className="mb-3">
      <Animated.View style={press}>
        <View
          className={`flex-row items-center bg-card border border-line rounded-3xl ${
            compact
              ? "pl-3 pr-1 py-3 min-h-[72px]"
              : "pl-4 pr-2 py-5 min-h-[104px]"
          }`}
        >
          <Pressable
            onPress={() => open(story)}
            onPressIn={() => {
              scale.value = withSpring(0.97);
              prefetch(story.id);
            }}
            onPressOut={() => (scale.value = withSpring(1))}
            accessibilityRole="button"
            accessibilityLabel={storyLabel(
              story,
              showRank ? index + 1 : undefined,
            )}
            accessibilityHint="Opens the story and its comments"
            accessibilityActions={
              onRemove
                ? [{ name: "remove", label: "Remove from saved" }]
                : undefined
            }
            onAccessibilityAction={(e) => {
              if (e.nativeEvent.actionName === "remove") onRemove?.();
            }}
            className="flex-row items-center flex-1"
          >
            {showRank && (
              <Text
                className={`font-black text-ghost ${compact ? "text-2xl w-10" : "text-4xl w-14"}`}
              >
                {String(index + 1).padStart(2, "0")}
              </Text>
            )}
            <View className="justify-center flex-1">
              <Text
                className={`font-semibold text-ink ${
                  compact ? "text-sm leading-5" : "text-base leading-6"
                }`}
                numberOfLines={2}
                ellipsizeMode="tail"
              >
                {title}
              </Text>
              <View
                className={`flex-row items-center gap-3 ${compact ? "mt-2" : "mt-3"}`}
              >
                <View className="bg-orange-500/15 rounded-full px-2.5 py-1">
                  <Text className="text-xs font-bold text-orange-400">
                    ▲ {points}
                  </Text>
                </View>
                <Text className="text-xs text-muted">💬 {comments}</Text>
                <Text
                  className="flex-1 text-xs text-accent-300"
                  numberOfLines={1}
                >
                  {domain}
                </Text>
              </View>
            </View>
          </Pressable>

          <BookmarkButton story={story} />
        </View>
      </Animated.View>
    </Animated.View>
  );
}

import { LinearGradient } from "expo-linear-gradient";
import { Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useEntering } from "../hooks/useMotion";
import { useOpenStory } from "../hooks/useOpenStory";
import { usePrefetchComments } from "../hooks/usePrefetchComments";
import { useThemeColors } from "../hooks/useThemeColors";
import { Story } from "../types/story";
import { storyLabel } from "../utils/a11y";
import BookmarkButton from "./BookmarkButton";

export default function HeroCard({ story }: { story: Story }) {
  const { title, domain, points, comments } = story;
  const c = useThemeColors();
  const open = useOpenStory();
  const prefetch = usePrefetchComments();
  const entering = useEntering();
  const scale = useSharedValue(1);
  const press = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View entering={entering} className="mb-5">
      <Animated.View style={press}>
        <View>
          <Pressable
            onPress={() => open(story)}
            onPressIn={() => {
              scale.value = withSpring(0.97);
              prefetch(story.id);
            }}
            onPressOut={() => (scale.value = withSpring(1))}
            accessibilityRole="button"
            accessibilityLabel={`Top story. ${storyLabel(story)}`}
            accessibilityHint="Opens the story and its comments"
          >
            <View className="rounded-[32px] overflow-hidden">
              <LinearGradient
                colors={c.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  padding: 24,
                  minHeight: 260,
                  justifyContent: "space-between",
                }}
              >
                <View className="absolute rounded-full -top-10 -right-10 w-44 h-44 bg-white/10" />
                <View className="absolute rounded-full -bottom-12 -left-8 w-36 h-36 bg-white/10" />

                <View className="flex-row items-center">
                  <View className="bg-white/20 rounded-full px-3 py-1.5">
                    <Text className="text-xs font-bold tracking-widest text-white">
                      🔥 #1 TRENDING
                    </Text>
                  </View>
                </View>

                <Text
                  className="mt-6 text-3xl font-extrabold leading-9 text-white"
                  numberOfLines={4}
                >
                  {title}
                </Text>

                <View className="flex-row items-center gap-3 mt-6">
                  <View className="bg-white rounded-full px-3 py-1.5">
                    <Text className="text-xs font-bold text-accent-600">
                      ▲ {points}
                    </Text>
                  </View>
                  <Text className="text-sm text-white/80">💬 {comments}</Text>
                  <Text
                    className="flex-1 text-sm text-white/70"
                    numberOfLines={1}
                  >
                    {domain}
                  </Text>
                </View>
              </LinearGradient>
            </View>
          </Pressable>

          <View className="absolute top-4 right-4">
            <BookmarkButton story={story} light />
          </View>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

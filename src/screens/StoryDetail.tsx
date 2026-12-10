import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { FlatList, Platform, Pressable, Share, Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import BookmarkButton from "../components/BookmarkButton";
import CommentCard from "../components/CommentCard";
import SkeletonCard from "../components/SkeletonCard";
import StateView from "../components/StateView";
import ThemedStatusBar from "../components/ThemedStatusBar";
import { useComments } from "../hooks/useComments";
import { useHaptics } from "../hooks/useHaptics";
import { useEntering } from "../hooks/useMotion";
import { useStory } from "../hooks/useStory";
import { useThemeColors } from "../hooks/useThemeColors";
import { Story } from "../types/story";
import { storyLabel } from "../utils/a11y";
import { buildShareMessage, buildShareUrl } from "../utils/links";

type Params = {
  id: string;
  title?: string;
  url?: string;
  domain?: string;
  author?: string;
  points?: string;
  comments?: string;
};

export default function StoryDetail() {
  const p = useLocalSearchParams<Params>();
  const router = useRouter();
  const { tap } = useHaptics();
  const c = useThemeColors();
  const entering = useEntering();

  const id = String(p.id);

  // Opened from a card: the details come along. Opened from a link: only the id does.
  const fromParams: Story | null = p.title
    ? {
        id,
        title: String(p.title),
        url: String(p.url),
        domain: String(p.domain),
        author: String(p.author),
        points: Number(p.points),
        comments: Number(p.comments),
      }
    : null;

  const {
    story,
    status: storyStatus,
    retry: retryStory,
  } = useStory(id, fromParams);
  const { comments, status, retry } = useComments(id);

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/feed");
  };

  const onShare = async () => {
    if (!story) return;
    tap();
    try {
      await Share.share(
        Platform.OS === "ios"
          ? { message: story.title, url: buildShareUrl(story.id) }
          : { message: buildShareMessage(story) },
      );
    } catch {
      // the person closed the share sheet
    }
  };

  const topBar = (
    <View className="flex-row items-center justify-between px-6 pt-2 pb-4">
      <Pressable
        onPress={goBack}
        accessibilityRole="button"
        accessibilityLabel="Close story"
        className="w-11 h-11 rounded-full bg-card border border-line items-center justify-center active:opacity-80"
      >
        <Ionicons name="chevron-down" size={22} color={c.ink} />
      </Pressable>

      {story && (
        <View className="flex-row items-center gap-3">
          <Pressable
            onPress={onShare}
            accessibilityRole="button"
            accessibilityLabel="Share story"
            className="w-11 h-11 rounded-full bg-card border border-line items-center justify-center active:opacity-80"
          >
            <Ionicons name="share-outline" size={22} color={c.ink} />
          </Pressable>
          <View className="w-11 h-11 rounded-full bg-card border border-line items-center justify-center">
            <BookmarkButton story={story} className="p-0" />
          </View>
        </View>
      )}
    </View>
  );

  if (!story) {
    return (
      <SafeAreaView className="flex-1 bg-app">
        <ThemedStatusBar />
        {topBar}

        {storyStatus === "loading" && (
          <View className="px-6">
            {[0, 1, 2].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </View>
        )}

        {storyStatus === "not-found" && (
          <StateView
            emoji="🔎"
            title="Story not found"
            body="This link may be old, or the story was removed."
            action="Go to feed"
            onAction={() => router.replace("/feed")}
          />
        )}

        {storyStatus === "error" && (
          <StateView
            emoji="📡"
            title="Couldn't load this story"
            body="Check your connection and try again."
            action="Retry"
            onAction={retryStory}
          />
        )}
      </SafeAreaView>
    );
  }

  const header = (
    <View>
      <Animated.View entering={entering}>
        <View
          accessible
          accessibilityLabel={`${storyLabel(story)}, by ${story.author}`}
          className="rounded-[32px] overflow-hidden mb-4"
        >
          <LinearGradient
            colors={c.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ padding: 24 }}
          >
            <View className="self-start bg-white/20 rounded-full px-3 py-1.5">
              <Text className="text-xs font-bold text-white">
                {story.domain}
              </Text>
            </View>
            <Text className="text-2xl font-extrabold text-white leading-8 mt-4">
              {story.title}
            </Text>
            <View className="flex-row items-center mt-5 gap-3">
              <View className="bg-white rounded-full px-3 py-1.5">
                <Text className="text-xs font-bold text-accent-600">
                  ▲ {story.points}
                </Text>
              </View>
              <Text className="text-sm text-white/80">💬 {story.comments}</Text>
              <Text className="text-sm text-white/70 flex-1" numberOfLines={1}>
                by {story.author}
              </Text>
            </View>
          </LinearGradient>
        </View>
      </Animated.View>

      <Pressable
        onPress={() => WebBrowser.openBrowserAsync(story.url)}
        accessibilityRole="link"
        accessibilityLabel="Open article in browser"
        className="h-14 rounded-full bg-accent-500 flex-row items-center justify-center gap-2 active:opacity-80"
      >
        <Text className="text-white font-semibold text-base">Open article</Text>
        <Ionicons name="open-outline" size={18} color="#FFFFFF" />
      </Pressable>

      <Text
        accessibilityRole="header"
        className="text-xl font-bold text-ink mt-8 mb-4"
      >
        Top comments
      </Text>
    </View>
  );

  const empty =
    status === "loading" ? (
      <View>
        {[0, 1, 2].map((i) => (
          <SkeletonCard key={i} />
        ))}
      </View>
    ) : status === "error" ? (
      <View className="-mt-10">
        <StateView
          emoji="📡"
          title="Couldn't load comments"
          body="Check your connection and try again."
          action="Retry"
          onAction={retry}
        />
      </View>
    ) : (
      <View className="-mt-10">
        <StateView
          emoji="💬"
          title="No comments yet"
          body="This story has no discussion yet."
        />
      </View>
    );

  return (
    <SafeAreaView className="flex-1 bg-app">
      <ThemedStatusBar />
      {topBar}

      <FlatList
        data={status === "success" ? comments : []}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <CommentCard comment={item} index={index} />
        )}
        ListHeaderComponent={header}
        ListEmptyComponent={empty}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32 }}
      />
    </SafeAreaView>
  );
}

import { Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { useEntering } from "../hooks/useMotion";
import { TEXT_CLASSES, useSettings } from "../store/useSettings";
import { Comment } from "../types/comment";
import { commentLabel } from "../utils/a11y";

const COLORS = [
  "bg-accent-500",
  "bg-pink-500",
  "bg-orange-500",
  "bg-emerald-500",
  "bg-sky-500",
];

type Props = { comment: Comment; index: number };

export default function CommentCard({ comment, index }: Props) {
  const textSize = useSettings((s) => s.textSize);
  const color = COLORS[comment.author.charCodeAt(0) % COLORS.length];
  const entering = useEntering(Math.min(index, 8) * 60);

  return (
    <Animated.View
      entering={entering}
      accessible
      accessibilityLabel={commentLabel(comment)}
      className="p-4 mb-3 border bg-card border-line rounded-2xl"
    >
      <View className="flex-row items-center mb-3">
        <View
          className={`w-8 h-8 rounded-full items-center justify-center ${color}`}
        >
          <Text className="text-sm font-bold text-white">
            {comment.author.charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text
          className="flex-1 ml-3 text-sm font-semibold text-body"
          numberOfLines={1}
        >
          {comment.author}
        </Text>
        {comment.replies > 0 && (
          <Text className="text-xs text-faint">↳ {comment.replies}</Text>
        )}
      </View>
      <Text className={`text-body ${TEXT_CLASSES[textSize]}`} numberOfLines={8}>
        {comment.text}
      </Text>
    </Animated.View>
  );
}

import { Ionicons } from "@expo/vector-icons";
import { useEffect } from "react";
import { Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

type Props = {
  color: string;
  label: string;
  selected: boolean;
  onPress: () => void;
};

export default function AccentSwatch({
  color,
  label,
  selected,
  onPress,
}: Props) {
  const s = useSharedValue(selected ? 1 : 0);

  useEffect(() => {
    s.value = withSpring(selected ? 1 : 0, { damping: 12, stiffness: 180 });
  }, [selected]);

  const ring = useAnimatedStyle(() => ({
    opacity: s.value,
    transform: [{ scale: 0.85 + s.value * 0.15 }],
  }));

  const dot = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - s.value * 0.12 }],
  }));

  return (
    <Pressable
      onPress={onPress}
      hitSlop={6}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={`${label} accent`}
      className="items-center justify-center w-12 h-12"
    >
      <Animated.View
        style={[ring, { borderColor: color }]}
        className="absolute w-12 h-12 border-2 rounded-full"
      />
      <Animated.View
        style={[dot, { backgroundColor: color }]}
        className="items-center justify-center w-8 h-8 rounded-full"
      >
        {selected && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
      </Animated.View>
    </Pressable>
  );
}

import { useEffect } from "react";
import { Pressable } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useThemeColors } from "../hooks/useThemeColors";

type Props = { value: boolean; onChange: (v: boolean) => void; label: string };

export default function ToggleSwitch({ value, onChange, label }: Props) {
  const { line, accent } = useThemeColors();
  const p = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    p.value = withSpring(value ? 1 : 0, { damping: 15, stiffness: 200 });
  }, [value]);

  const track = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(p.value, [0, 1], [line, accent]),
  }));

  const knob = useAnimatedStyle(() => ({
    transform: [{ translateX: p.value * 24 }],
  }));

  return (
    <Pressable
      onPress={() => onChange(!value)}
      hitSlop={10}
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
    >
      <Animated.View
        style={track}
        className="justify-center h-8 px-1 rounded-full w-14"
      >
        <Animated.View style={knob} className="w-6 h-6 bg-white rounded-full" />
      </Animated.View>
    </Pressable>
  );
}

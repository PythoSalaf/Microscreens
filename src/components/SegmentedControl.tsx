import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

type Option<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  options: Option<T>[];
  value: T;
  onChange: (v: T) => void;
  label: string;
};

export default function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
}: Props<T>) {
  const w = useSharedValue(0);
  const index = options.findIndex((o) => o.value === value);
  const pos = useSharedValue(index);

  useEffect(() => {
    pos.value = withSpring(index, { damping: 18, stiffness: 180 });
  }, [index]);

  const pill = useAnimatedStyle(() => ({
    width: w.value,
    transform: [{ translateX: w.value * pos.value }],
  }));

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={label}
      className="flex-row p-1 border rounded-full bg-app border-line"
      onLayout={(e) => {
        w.value = (e.nativeEvent.layout.width - 10) / options.length;
      }}
    >
      <Animated.View
        style={pill}
        className="absolute rounded-full top-1 bottom-1 left-1 bg-accent-500"
      />
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="radio"
            accessibilityState={{ selected: on }}
            accessibilityLabel={o.label}
            className="flex-1 min-h-[44px] items-center justify-center py-1"
          >
            <Text
              maxFontSizeMultiplier={1.3}
              className={`text-sm font-semibold ${on ? "text-white" : "text-muted"}`}
            >
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

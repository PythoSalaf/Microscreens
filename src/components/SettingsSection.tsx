import { ReactNode } from "react";
import { Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useEntering } from "../hooks/useMotion";

type Props = { title: string; delay?: number; children: ReactNode };

export default function SettingsSection({ title, delay = 0, children }: Props) {
  const entering = useEntering(delay);
  return (
    <Animated.View entering={entering} className="mb-6">
      <Text className="mb-3 ml-2 text-xs font-semibold tracking-widest text-accent-300">
        {title}
      </Text>
      <View className="overflow-hidden border bg-card border-line rounded-3xl">
        {children}
      </View>
    </Animated.View>
  );
}

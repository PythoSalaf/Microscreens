import { Pressable, Text, View } from "react-native";

type Option<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  options: Option<T>[];
  value: T;
  onChange: (v: T) => void;
  label: string;
};

export default function PillSelect<T extends string>({
  options,
  value,
  onChange,
  label,
}: Props<T>) {
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={label}
      className="flex-row flex-wrap gap-2"
    >
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="radio"
            accessibilityState={{ selected: on }}
            accessibilityLabel={o.label}
            className={`min-h-[44px] justify-center px-4 rounded-full border ${
              on ? "bg-accent-500 border-accent-500" : "bg-app border-line"
            }`}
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

import { View } from "react-native";
import { ACCENTS, ACCENT_IDS, AccentId } from "../theme/palette";
import AccentSwatch from "./AccentSwatch";

type Props = { value: AccentId; onChange: (id: AccentId) => void };

export default function AccentPicker({ value, onChange }: Props) {
  return (
    <View className="flex-row justify-between">
      {ACCENT_IDS.map((id) => (
        <AccentSwatch
          key={id}
          color={ACCENTS[id].hex[500]}
          label={ACCENTS[id].label}
          selected={id === value}
          onPress={() => onChange(id)}
        />
      ))}
    </View>
  );
}

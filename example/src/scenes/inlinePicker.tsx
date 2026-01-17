import { Text, type TextStyle, View } from "react-native";
import {
  durationFromSeconds,
  durationToString,
  InlineTimePicker,
  type InlineTimePickerProps
} from "@pluto-whale-studio/time-picker";
import { useMemo, useState } from "react";
import STYLES from "../constants/STYLES";

export default function InlinePicker() {
  // keep track of selected duration
  const [duration, setDuration] = useState(() => durationFromSeconds(0));
  const durationString = useMemo(() => durationToString(duration), [duration]);
  
  const exampleProps: InlineTimePickerProps = {
    duration: duration,
    setDuration: setDuration,

    // optional
    addLeadingZeros: true,
    containerStyle: STYLES.timeContainer,
    pickerContainerStyle: STYLES.pickerContainer,
    timeLabelsStyle: STYLES.text
  };

  return (
    <View>
      <InlineTimePicker {...exampleProps} />
      <Text style={durationTextStyle}>
        Selected duration: {durationString}
      </Text>
    </View>
  );
}

const durationTextStyle: TextStyle = {
  ...STYLES.text,
  textAlign: "right",
  marginRight: 60,
  fontStyle: "italic"
};

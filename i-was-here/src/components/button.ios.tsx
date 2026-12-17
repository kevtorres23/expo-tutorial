import { StyleSheet, View } from "react-native";
import { Host, Button as SwiftUIButton } from "@expo/ui/swift-ui";
import {
  buttonStyle,
  controlSize,
  foregroundStyle,
  frame,
  tint,
  font
} from "@expo/ui/swift-ui/modifiers";

type ButtonProps = {
  label: string;
  theme?: "primary";
  onPress?: () => void;
};

export default function Button(props: ButtonProps) {
  if (props.theme === "primary") {
    return (
      <View style={styles.buttonContainer}>
        <Host matchContents>
          <SwiftUIButton
            label={props.label}
            systemImage="photo"
            onPress={props.onPress}
            modifiers={[
              buttonStyle("borderedProminent"),
              controlSize("large"),
              tint("#0284c7"),
              foregroundStyle("#fff"),
              frame({ width: Infinity }),
            ]}
          />
        </Host>
      </View>
    );
  }

  return (
    <View style={styles.buttonContainer}>
      <Host matchContents>
        <SwiftUIButton
          label={props.label}
          onPress={props.onPress}
          modifiers={[
            buttonStyle("borderedProminent"),
            controlSize("large"),
            tint("#bfdbfe"),
            foregroundStyle("#0284c7"),
            font({size: 15})
          ]}
        />
      </Host>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    width: "100%",
    alignItems: "flex-start",
    justifyContent: "center",
  },
});

import { StyleSheet, View } from "react-native";
import { Host, Button as SwiftUIButton } from "@expo/ui/swift-ui";
import {
  buttonStyle,
  controlSize,
  foregroundStyle,
  tint,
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
              foregroundStyle("#0284c7"),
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
            tint("#0284c7"),
            foregroundStyle("#0284c7"),
          ]}
        />
      </Host>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    width: 320,
    height: 68,
    alignItems: "center",
    justifyContent: "center",
  },
});

import { StyleSheet, View } from "react-native";
import {
  Host,
  Button as ComposeButton,
  TextButton,
  Icon,
  Row,
  Text,
} from "@expo/ui/jetpack-compose";

type Props = {
  label: string;
  theme?: "primary";
  children: React.ReactNode;
  onPress?: () => void;
};

export default function Button({ label, theme, onPress }: Props) {
  if (theme === "primary") {
    return (
      <View style={styles.buttonContainer}>
        <Host matchContents>
          <ComposeButton
            onClick={onPress}
            colors={{ containerColor: "#0284c7", contentColor: "#fff" }}
          >
            <Row
              verticalAlignment="center"
              horizontalArrangement={{ spacedBy: 8 }}
            >
              <Icon
                source={require("@expo/material-symbols/image.xml")}
                size={18}
                tint="#fff"
              />
              <Text color="#fff">{label}</Text>
            </Row>
          </ComposeButton>
        </Host>
      </View>
    );
  }

  return (
    <View style={styles.buttonContainer}>
      <Host matchContents>
        <TextButton onClick={onPress} colors={{ contentColor: "#fff" }}>
          <Text color="#fff">{label}</Text>
        </TextButton>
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

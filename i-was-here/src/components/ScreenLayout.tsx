import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ScreenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SafeAreaView style={styles.container}>{children}</SafeAreaView>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 50,
    paddingHorizontal: 30,
    paddingTop: 30,
    alignItems: "flex-start",
    justifyContent: "flex-start",
  }
});

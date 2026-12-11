import { Text, View, StyleSheet } from "react-native";
import ScreenLayout from "@/components/ScreenLayout";
import Heading from "@/components/Heading";
import Button from "@/components/Button";

export default function Index() {
  return (
    <ScreenLayout>
      <View style={styles.mainContainer}>
        <View style={styles.container}>
          <Heading text="¡Bienvenido!" />
          <Text style={styles.normalText}>¿En qué lugares estarás hoy?</Text>
        </View>
        <Button label="Agregar una locación" onPress={() => ""} />
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    gap: 25,
    width: "100%"
  },
  container: {
    flex: 1,
    gap: 15,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    width: "100%",
  },
  link: {
    textDecorationLine: "underline",
    color: "blue",
  },
  normalText: {
    fontSize: 16,
    fontWeight: 400,
    color: "#475569",
  },
});

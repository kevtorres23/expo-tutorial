import { Text, View, StyleSheet } from "react-native";
import ScreenLayout from "@/components/ScreenLayout";
import Heading from "@/components/Heading";
import Subheader from "@/components/Subheader";
import Button from "@/components/button";
import { SymbolView } from "expo-symbols";

export default function Index() {
  return (
    <ScreenLayout>
      <View style={styles.mainContainer}>
        <View style={styles.container}>
          <Heading text="¡Bienvenido!" />
          <Text style={styles.normalText}>¿En qué lugares estarás hoy?</Text>
        </View>
        <Button theme="primary" label="Agregar una locación" onPress={() => ""}>
          <SymbolView
            name={{ ios: "photo", android: "upload", web: "upload" }}
            size={20}
            tintColor="#fff"
          />
        </Button>
      </View>

      <View style={styles.mainContainer}>
        <Subheader text="Lugares visitados" />
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    gap: 25,
    width: "100%",
  },
  container: {
    gap: 10,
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

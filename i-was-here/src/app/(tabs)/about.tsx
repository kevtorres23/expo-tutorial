import { Text, View, StyleSheet } from "react-native";
import ScreenLayout from "@/components/ScreenLayout";

export default function About() {
  return (
    <ScreenLayout>
      <View style={styles.container}>
        <Text style={styles.header}>Sobre la aplicación</Text>
        <Text style={styles.text}>
          Esta aplicación fue desarrollada con fines de aprendizaje solamente,
          mientras me encontraba tomando el curso oficial de Expo. También
          quería experimentar un poco con el consumo de APIs de ubicación.
        </Text>
        <Text style={styles.text}>
          La API que utilicé se llama "nombre-api". Es gratuita y arroja las
          coordenadas de la ubicación del dispositivo cuando se llama. Utilizo
          esas coordenadas para guardar mi ubicación con un nombre y una
          descripción.
        </Text>
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 10,
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  header: {
    fontSize: 20,
    fontWeight: "600",
  },
  text: {
    fontSize: 16,
    color: "#475569"
  }
});

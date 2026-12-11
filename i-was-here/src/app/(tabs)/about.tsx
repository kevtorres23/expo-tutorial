import { Text, View, StyleSheet } from "react-native";

export default function About() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Sobre la aplicación</Text>
      <Text>
        Esta aplicación fue desarrollada con fines de aprendizaje solamente,
        mientras me encontraba tomando el curso oficial de Expo. También quería
        experimentar un poco con el consumo de APIs de ubicación.
      </Text>
      <Text>
        La API que utilicé se llama "nombre-api". Es gratuita y arroja las
        coordenadas de la ubicación del dispositivo cuando se llama. Utilizo
        esas coordenadas para guardar mi ubicación con un nombre y una
        descripción.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    fontSize: 18,
    fontWeight: "600",
  },
});

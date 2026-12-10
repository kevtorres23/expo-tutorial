import { Text, View, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>¡Bienvenido a tus trayectos de la semana!</Text>
      <Link style={styles.link} href={"/about"}>Conocer más de la app</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  link: {
    textDecorationLine: "underline",
    color: "blue",
  },
});

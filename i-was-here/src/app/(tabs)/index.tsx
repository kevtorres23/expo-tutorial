import { Text, View, StyleSheet } from "react-native";
import ScreenLayout from "@/components/ScreenLayout";
import Heading from "@/components/Heading";
import Subheader from "@/components/Subheader";
import Button from "@/components/button";
import { SymbolView } from "expo-symbols";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import LocationModal from "@/components/LocationModal";

export default function Index() {
  const [selectedImage, setSelectedImage] = useState<string | undefined>(
    undefined,
  );
  const [isModalVisible, setIsModalVisible] = useState(false);

  const pickImageAsync = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    } else {
      alert("No seleccionaste ninguna imagen");
    }
  };

  const onNewLocation = () => {
    setIsModalVisible(true);
  };

  const onModalClose = () => {
    setIsModalVisible(false);
  };

  return (
    <ScreenLayout>
      <View style={styles.mainContainer}>
        <View style={styles.container}>
          <Heading text="¡Bienvenido!" />
          <Text style={styles.normalText}>¿En qué lugares estarás hoy?</Text>
        </View>
        <Button
          theme="primary"
          label="Agregar una locación"
          onPress={onNewLocation}
        >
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

      <LocationModal isVisible={isModalVisible} onClose={onModalClose}>

      </LocationModal>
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

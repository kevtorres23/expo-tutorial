import { PropsWithChildren, useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { BottomSheet, RNHostView, useNativeState } from "@expo/ui";
import Button from "@/components/button";
import * as ImagePicker from "expo-image-picker";
import TextInput from "./TextInput";

type Props = PropsWithChildren<{
  isVisible: boolean;
  onClose: () => void;
}>;

export default function LocationModal({ isVisible, children, onClose }: Props) {
  const [isPickerLoading, setIsPickerLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | undefined>(
    undefined,
  );
  const [fileId, setFileId] = useState<number | undefined>();
  const placeName = useNativeState("");

  const handleChangeText = (val: string) => {
    placeName.value = val;
  };

  function onSaveLocation() {

  };

  const pickImageAsync = async () => {
    try {
      setIsPickerLoading(true);
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled) {
        console.log(result);
        setSelectedImage(result.assets[0].uri);
        setFileId(result.assets[0].fileSize);
      } else {
        alert("No seleccionaste ninguna imagen");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsPickerLoading(false);
    }
  };

  return (
    <BottomSheet
      isPresented={isVisible}
      onDismiss={onClose}
      snapPoints={["half"]}
      containerColor="#f1f5f9"
    >
      {/*Displays React Native views inside the sheet*/}
      <RNHostView>
        <View style={styles.modal}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Guardar nuevo lugar</Text>
            <Text style={styles.normalText}>
              Llena los campos para guardar tu locación.
            </Text>
          </View>

          <View style={styles.container}>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Nombre del lugar</Text>
              <TextInput text={placeName} onTextChange={handleChangeText} />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Imagen</Text>
              {selectedImage && (
                <View style={styles.selectedFileContainer}>
                  <Text style={styles.fileName}>Archivo: {fileId}</Text>
                </View>
              )}
              <Button
                onPress={pickImageAsync}
                label={isPickerLoading ? "Cargando..." : "Seleccionar archivo"}
              />
            </View>
          </View>

          <Button
            onPress={onSaveLocation}
            label="Guardar lugar"
            theme="primary"
          />
        </View>
      </RNHostView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  modal: {
    padding: 15,
    gap: 30,
  },
  modalHeader: {
    gap: 10,
  },
  container: {
    gap: 25,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  normalText: {
    fontSize: 16,
    color: "#475569",
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: 500,
    color: "#475569",
  },
  inputContainer: {
    gap: 12,
  },
  selectedFileContainer: {
    backgroundColor: "#e2e8f0",
    borderColor: "#cbd5e1",
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  fileName: {
    color: "#475569",
    fontSize: 16,
    fontWeight: 400,
  },
});

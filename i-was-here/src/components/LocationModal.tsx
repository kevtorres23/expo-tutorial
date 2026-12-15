import { PropsWithChildren, useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { BottomSheet, RNHostView, useNativeState } from "@expo/ui";
import Subheader from "./Subheader";
import TextInput from "./TextInput";

type Props = PropsWithChildren<{
  isVisible: boolean;
  onClose: () => void;
}>;

export default function LocationModal({ isVisible, children, onClose }: Props) {
  const placeName = useNativeState("");

  const handleChangeText = (val: string) => {
    placeName.value = val;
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
          <View style={styles.container}>
            <Text style={styles.modalTitle}>Guardar nuevo lugar</Text>
            <Text style={styles.normalText}>
              Llena los campos para guardar tu locación.
            </Text>
          </View>

          <View style={styles.container}>
            <TextInput text={placeName} onTextChange={handleChangeText}/>
          </View>
        </View>
      </RNHostView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  modal: {
    padding: 15,
    gap: 20,
  },
  container: {
    gap: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  normalText: {
    fontSize: 16,
    color: "#475569",
  },
});

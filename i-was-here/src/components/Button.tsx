import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

type ButtonProps = {
  onPress: () => void;
  children?: React.ReactNode;
  theme?: "primary";
  label: string;
};

export default function Button(props: ButtonProps) {
  return (
    <Pressable style={styles.button} onPress={props.onPress}>
      {props.children}
      <Text style={styles.text}>{props.label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#0284c7",
    borderRadius: 999,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  text: {
    color: "white",
    fontSize: 15,
    textAlign: "center",
    fontWeight: 600,
  },
});

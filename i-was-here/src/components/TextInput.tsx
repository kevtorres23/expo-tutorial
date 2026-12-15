import { Host, TextInput as Input, ObservableState, useNativeState } from '@expo/ui';
import { useCallback } from 'react';
import { StyleSheet } from 'react-native';

type InputProps = {
    text: ObservableState<string>;
    onTextChange: (val: string) => void;
}

export default function TextInput(props: InputProps) {

  return (
    <Host matchContents={{ vertical: true }} style={styles.inputContainer}>
      <Input style={styles.input} value={props.text} placeholder="Type here" onChangeText={props.onTextChange} />
    </Host>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    backgroundColor: "#e2e8f0",
    width: "100%",
    borderRadius: 10,
  },
  input: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  }
})
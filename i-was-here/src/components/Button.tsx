import { Pressable, Text, StyleSheet } from "react-native"

type ButtonProps = {
    onPress: () => void;
    label: string;
}

export default function Button(props: ButtonProps) {
    return (
        <Pressable style={styles.button} onPress={props.onPress}>
            <Text style={styles.text}>{props.label}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    button: {
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: "#9333ea",
        borderRadius: 999,
        width: "100%"
    },
    text: {
        color: "white",
        fontSize: 15,
        width: "100%",
        textAlign: "center",
        fontWeight: 600,
    }
})
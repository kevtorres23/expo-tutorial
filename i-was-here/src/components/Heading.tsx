import { Text, StyleSheet } from "react-native"

export default function Heading({text}: {text: string}) {
    return <Text style={styles.text}>
        {text}
    </Text>
}

const styles = StyleSheet.create({
    text: {
        color: "#0f172a",
        fontSize: 28,
        fontWeight: 600,
    }
})
import { Text, StyleSheet } from "react-native"

export default function Subheader({text}: {text: string}) {
    return <Text style={styles.text}>
        {text}
    </Text>
}

const styles = StyleSheet.create({
    text: {
        color: "#0f172a",
        fontSize: 18,
        fontWeight: 600,
    }
})
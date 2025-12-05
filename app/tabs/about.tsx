import { Text, View, StyleSheet } from "react-native";

export default function About() {
    return (
        <View>
            <Text>About Screen</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
});

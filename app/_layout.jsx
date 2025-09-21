import { Stack } from "expo-router";
import { View, Text, StyleSheet, useColorScheme } from "react-native";

const RootLayout = () => {
    const colorScheme = useColorScheme();
    console.log(colorScheme);
    return <View style={{ flex: 1 }}>
        <Stack screenOptions={{
            headerStyle: { backgroundColor: "#6b6b6bff" },
            headerTintColor: "#fff",
            headerTitleStyle: { fontWeight: "bold" }
        }}>
            <Stack.Screen name="index" options={{ title: "Головна" }} />
            <Stack.Screen name="(about)" options={{ title: "Про мене" }} />
            <Stack.Screen name="blog" options={{ title: "Записи блогу" }} />
            <Stack.Screen name="cities" options={{ title: "Міста" }} />
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />

        </Stack>


    </View>
}
export default RootLayout;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
})
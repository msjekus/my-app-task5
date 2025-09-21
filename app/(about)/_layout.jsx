import { Stack } from "expo-router";
import { View, Text, StyleSheet, useColorScheme } from "react-native";

const RootLayout = () => {
    const colorScheme = useColorScheme();
    console.log(colorScheme);
    return <View style={{ flex: 1 }}>
        <Stack screenOptions={{
            headerShown: false,
            headerStyle: { backgroundColor: "#6b6b6bff" },
            headerTintColor: "#fff",
            headerTitleStyle: { fontWeight: "bold" }
        }}>
            <Stack.Screen name="index" options={
                { title: "Головна" }
            } />
            <Stack.Screen name="education" options={
                { title: "Освіта" }
            } />
            <Stack.Screen name="hobby" options={
                { title: "Хоббі" }
            } />
            <Stack.Screen name="achievements" options={
                { title: "Досягнення" }
            } />
            <Stack.Screen name="interests" options={
                { title: "Інтереси" }
            } />
        </Stack>
        {/* <Text>Footer</Text> */}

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
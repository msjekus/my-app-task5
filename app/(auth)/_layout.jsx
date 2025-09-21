import { Stack } from "expo-router";
import { View } from "react-native";

const AuthLayout = () => {
    return (<View style={{ flex: 1 }}>
        <Stack screenOptions={
            {
                animation: "slide_from_left",
                headerStyle: { backgroundColor: "#6b6b6bff" },
                headerTintColor: "#fff",
                headerTitleStyle: { fontWeight: "bold" }
            }}>
            <Stack.Screen name="login" options={{ title: "Увійти" }} />
            <Stack.Screen name="register" options={{ title: "Реєстрація" }} />
        </Stack>
    </View>

    )
}
export default AuthLayout;
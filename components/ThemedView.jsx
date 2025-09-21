import { Colors } from "../constants/colors";
import { View, useColorScheme } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ThemedView = ({ style, safe = false, ...props }) => {
    const colorScheme = useColorScheme();
    const insets = useSafeAreaInsets();
    const theme = Colors[colorScheme] ?? Colors.light;
    if (!safe) return (
        <View style={[{ backgroundColor: theme.background }, style]} {...props} />
    )
    return (
        <View style={
            [{
                backgroundColor: theme.background,
                paddingTop: insets.top,
                paddingBottom: insets.bottom,
            }, style,]} {...props} />
    )
}
export default ThemedView;

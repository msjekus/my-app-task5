import { Image, useColorScheme, StyleSheet } from "react-native";
import DarkLogo from "../assets/images/about-me-d.png"
import LightLogo from "../assets/images/about-me-l.png"
const ThemedLogo = ({ style, ...props }) => {
    const colorScheme = useColorScheme();
    const logo = colorScheme === "dark" ? DarkLogo : LightLogo;
    return (
        <Image source={logo} style={[styles.logo, style]} {...props}></Image>
    );
}
export default ThemedLogo;

const styles = StyleSheet.create({
    logo: {
        resizeMode: 'contain',
        height: 350,
        width: 350
    }
})
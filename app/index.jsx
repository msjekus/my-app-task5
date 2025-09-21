import { Text, View, StyleSheet, Image } from "react-native";
// import Logo from "../assets/images/kind.png";
import { Link } from "expo-router";
import ThemedView from "../components/ThemedView";
import ThemedText from "../components/ThemedText";
import ThemedLogo from "../components/ThemedLogo";
import Spacer from "../components/Spacer";

const Index = () => {
    return (
        <ThemedView style={styles.container}>
            {/* <ThemedText style={{ fontSize: 28, fontWeight: "bold" }} title={true}>Моя інформація</ThemedText> */}
            {/* <Image style={{ resizeMode: 'contain', height: 350, width: 350 }} source={Logo} /> */}
            <ThemedLogo style={styles.img} />
            <Spacer height={70}></Spacer>

            <View style={styles.linkGroup}>
                <Link style={styles.link} href="/about" ><ThemedText title={true}>Про мене</ThemedText></Link>
                <Link style={styles.link} href="/blog" ><ThemedText title={true}>Записи блогу</ThemedText></Link>
                <Link style={styles.link} href="/cities" ><ThemedText title={true}>Міста</ThemedText></Link>
                <Link style={styles.link} href="/login" ><ThemedText title={true}>Увійти</ThemedText></Link>
                {/* <Link style={styles.link} href="/hobby" ><ThemedText title={true}>Хоббі</ThemedText></Link>
                <Link style={styles.link} href="/education"><ThemedText title={true}>Освіта</ThemedText></Link>
                <Link style={styles.link} href="/interests"><ThemedText title={true}>Інтереси</ThemedText></Link>
                <Link style={styles.link} href="/achievements"><ThemedText title={true}>Досягнення</ThemedText></Link> */}
            </View>
        </ThemedView>
    )
}
export default Index;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: '#26ffedff',
    },
    link: {
        marginTop: 20,
        fontSize: 20,
    },
    linkGroup: {
        // flexDirection: "row",
        justifyContent: "space-around",
        gap: 10,
        marginTop: 30,
        alignItems: "center",

    },
    img: {
        resizeMode: 'contain',
        height: 350,
        width: 350
    }
})
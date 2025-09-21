import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import Spacer from "../../components/Spacer";
const About = () => {
    return (
        <ThemedView style={styles.container}>
            <ThemedText title={true} style={{ fontSize: 28, fontWeight: 'bold' }}>Коротко про мене:</ThemedText>
            <Spacer></Spacer>
            <View style={styles.container1}>
                <Text style={{ fontSize: 23, fontWeight: 'bold' }}> Урсатій Євген Сергійович</Text>
                <Text style={styles.text}>Телефон : 0661508388 </Text>
                <Text style={styles.text}>Електронна адреса : msjekus@gmail.com </Text>
            </View>
            <View style={styles.linkGroup}>
                <Link style={styles.link} href="/hobby" ><ThemedText title={true}>Хоббі</ThemedText></Link>
                <Link style={styles.link} href="/education"><ThemedText title={true}>Освіта</ThemedText></Link>
                <Link style={styles.link} href="/interests"><ThemedText title={true}>Інтереси</ThemedText></Link>
                <Link style={styles.link} href="/achievements"><ThemedText title={true}>Досягнення</ThemedText></Link>
            </View>
            <Link style={styles.link} href="/"><ThemedText title={true}>На головну</ThemedText></Link>
        </ThemedView>
    );
}
export default About;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    container1: {
        padding: 10,
        borderWidth: 1,
        borderRadius: 40,
        backgroundColor: '#6b6b6bff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    link: {
        marginTop: 20,
        fontSize: 20,
    },
    text: {
        fontSize: 20,
    },
    linkGroup: {
        // flexDirection: "row",
        justifyContent: "space-around",
        gap: 10,
        marginTop: 30,
        alignItems: "center",

    },
});
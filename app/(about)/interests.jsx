import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import Spacer from "../../components/Spacer";

const Interests = () => {
    return (
        <ThemedView style={styles.container}>
            <ThemedText title={true} style={{ fontSize: 28, fontWeight: 'bold' }}>Мої інтереси:</ThemedText>
            <Spacer></Spacer>
            <View style={styles.container1}>
                <Text style={styles.text}>- Технології та програмування</Text>
                <Text style={styles.text}>- Прогулянки з сім'єю </Text>
                <Text style={styles.text}>- Настільні ігри, шахи, логічні задачі</Text>
                <Text style={styles.text}>- Кулінарія</Text>
                <Text style={styles.text}>- Фотографія</Text>
                <Text style={styles.text}>- Читання книг, особливо наукової фантастики та історії</Text>
                <Text style={styles.text}>- Спорт і активний спосіб життя</Text>
            </View>
            <Link style={styles.link} href="/"><ThemedText title={true}>На головну</ThemedText></Link>
        </ThemedView>
    );
}

export default Interests;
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
        backgroundColor: '#ffffffff',

    },
    link: {
        marginTop: 20,
        fontSize: 20,
        color: 'blue',

    },
    text: {
        padding: 5,
        fontSize: 20,
    }
});
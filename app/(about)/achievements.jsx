import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import Spacer from "../../components/Spacer";

const Achievements = () => {
    return (
        <ThemedView style={styles.container}>
            <ThemedText title={true} style={{ fontSize: 28, fontWeight: 'bold' }}>Мої досягнення:</ThemedText>
            <Spacer></Spacer>
            <View style={styles.container1}>
                <Text style={styles.text}>- Успішно реалізував застосунок на ASP.NET Core</Text>
                <Text style={styles.text}>- Написав телеграм бота на С#</Text>
                <Text style={styles.text}>- Розробив кілька веб-сайтів з використанням HTML, CSS та JavaScript</Text>
                <Text style={styles.text}>- Розробив веб застосунок на Python з використанням фреймворку Jango</Text>
                <Text style={styles.text}>- Активно навчаюсь і вдосконалюю свої навички в програмуванні</Text>
                <Text style={styles.text}>- Постійно працюю над особистими проектами, щоб застосовувати нові знання на практиці</Text>
            </View>
            <Link style={styles.link} href="/"><ThemedText title={true}>На головну</ThemedText></Link>
        </ThemedView>
    );
}

export default Achievements;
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
    },
    text: {
        padding: 5,
        fontSize: 20,
    }
});
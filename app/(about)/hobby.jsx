import { View, StyleSheet, Text } from "react-native"
import { Link } from "expo-router";
import ThemedView from "../../components/ThemedView";
import Spacer from "../../components/Spacer";
import ThemedText from "../../components/ThemedText";

const Hobby = () => {
    return (
        <ThemedView style={styles.container}>
            <ThemedText title={true} style={{ fontSize: 28, fontWeight: 'bold' }}>Моє хоббі: Кулінарія</ThemedText>
            <Spacer></Spacer>
            <View style={styles.container1}>
                <Text style={styles.text1}>Обожнюю готувати українські та молдавські страви такі як :</Text>
                <Spacer height={10}></Spacer>
                <Text style={styles.text}>-борщ,</Text>
                <Text style={styles.text}>-вареники, </Text>
                <Text style={styles.text}>-деруни,</Text>
                <Text style={styles.text}>-галушки,</Text>
                <Text style={styles.text}>-мамалига, </Text>
                <Text style={styles.text}>-струдлі.</Text>
            </View>
            <View style={styles.container1}>
                <Text style={styles.text1}>Відомі українці і молдавани :</Text> <Text> </Text>
                <Spacer height={10}></Spacer>
                <Text style={styles.text}>Богдан Ступка — легендарний актор, любив готувати борщ
                    і вареники, навіть жартував, що без них не може.</Text>
                <Spacer height={10}></Spacer>
                <Text style={styles.text}>Софія Ротару (родом із Буковини, де переплелися українська
                    й молдавська кухня) — у сімейних інтерв’ю згадувала про мамалигу як про улюблену
                    страву дитинства.</Text>
            </View>
            <Link style={styles.link} href="/"><ThemedText title={true}>На головну</ThemedText></Link>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',

    },
    container1: {
        marginTop: 20,
        padding: 10,
        borderWidth: 1,
        borderRadius: 40,
        backgroundColor: '#ffffffff',
    },
    text: {
        fontSize: 20,
    },
    text1: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    link: {
        marginTop: 20,
        fontSize: 20,
        color: 'blue',
    },
})

export default Hobby;
import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import Spacer from '../../components/Spacer';

const Education = () => {
    return (
        <ThemedView style={styles.container}>
            <ThemedText title={true} style={{ fontSize: 28, fontWeight: 'bold' }}>Моя освіта: </ThemedText>
            <Spacer></Spacer>
            <View style={styles.container1}>
                <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Навчаюсь у IT Step Academy за напрямком:
                    Software Development.</Text>
                <Text style={styles.text}>Aктивно працюю з C#, ASP.NET, C++, JavaScript, Python, Jango</Text>
                <Text style={styles.text}>HTML/CSS та системним програмуванням.</Text>
                <Text style={styles.text}>Маю чітку мету — розпочати кар’єру в IT</Text>
            </View>
            <Link style={styles.link} href="/"><ThemedText title={true}>На головну</ThemedText></Link>
        </ThemedView>
    )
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
        backgroundColor: '#fcfdfdff',

    },
    link: {
        marginTop: 20,
        fontSize: 20,
    },
    text: {
        fontSize: 20,
    },


})

export default Education;
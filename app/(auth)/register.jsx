import { View, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import Spacer from '../../components/Spacer';

const Register = () => {
    return (<ThemedView style={styles.container}  >
        <ThemedText title={true}>Увійти в акаунт</ThemedText>
        <Spacer height={40} />
        <Link href="/" style={styles.link}>
            <ThemedText>На головну</ThemedText>
        </Link>
        <Link href="/login" style={styles.link}>
            <ThemedText>Увійти</ThemedText>
        </Link>
    </ThemedView>)
}

export default Register;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    link: {
        marginTop: 20,
        fontSize: 20,
        color: 'blue'
    },
})
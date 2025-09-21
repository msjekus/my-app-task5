import { Link } from "expo-router"
import ThemedView from "../../components/ThemedView"
import ThemedText from "../../components/ThemedText"
import Spacer from "../../components/Spacer"
import { StyleSheet } from "react-native"

const Login = () => {
    return (<ThemedView style={styles.container}>
        <ThemedText title={true}>Увійти в акаунт</ThemedText>
        <Spacer height={40} />
        <Link href="/" style={styles.link}>
            <ThemedText title={true}>На головну</ThemedText>
        </Link>
        <Spacer />
        <Link href="/register" style={styles.link}>
            <ThemedText title={true}>Зареєструватися</ThemedText>
        </Link>

    </ThemedView>)
}
export default Login

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',

    },
    link: {
        marginTop: 20,
        fontSize: 20,
        color: "",

    },
})
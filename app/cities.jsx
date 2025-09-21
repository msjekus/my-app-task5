import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import ThemedView from '../components/ThemedView';
import ThemedText from '../components/ThemedText';
import Spacer from '../components/Spacer';
import { cities } from '../constants/cities';

const Cities = () => {
    return (
        <ThemedView style={styles.container}>
            <ThemedText title={true} style={styles.title}>
                Міста України
            </ThemedText>
            <Spacer />
            <ScrollView>
                {cities.map((item) => (
                    <View key={item.id} style={styles.cityContainer}>
                        <Text style={styles.country}>{item.country}</Text>
                        <Text style={styles.cityName}>{item.city}</Text>
                        <Image source={item.emblem} style={styles.emblem} />
                        <Text style={styles.description}>{item.description}</Text>
                        <Text style={styles.details}>Кількість жителів: {item.population}</Text>
                        <Text style={styles.details}>Площа: {item.area} км²</Text>
                    </View>
                ))}
            </ScrollView>

            {/* <FlatList
                data={cities}
                // keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.cityContainer}>
                        <Text style={styles.country}>{item.country}</Text>
                        <Text style={styles.cityName}>{item.name}</Text>
                        <Image source={item.emblem} style={styles.emblem} />
                        <Text style={styles.description}>{item.description}</Text>
                        <Text style={styles.details}>Кількість жителів: {item.population}</Text>
                        <Text style={styles.details}>Площа: {item.area}</Text>
                    </View>
                )}
            /> */}

            <Link style={styles.link} href="/">
                <ThemedText title={true}>На головну</ThemedText>
            </Link>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    cityContainer: {
        marginBottom: 20,
        padding: 15,
        borderWidth: 1,
        borderRadius: 20,
        backgroundColor: '#008bfcff',
    },
    country: {
        fontSize: 16,
        fontWeight: '600',
        color: '#666',
    },
    cityName: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    description: {
        fontSize: 18,
        marginBottom: 10,
    },
    details: {
        fontSize: 16,
        color: '#444',
    },
    emblem: {
        width: 100,
        height: 120,
        resizeMode: 'contain',
        marginBottom: 10,
        alignSelf: 'center',
    },
    link: {
        marginTop: 20,
        fontSize: 20,
        textAlign: 'center',
    },
});

export default Cities;
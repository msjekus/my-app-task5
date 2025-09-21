import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import ThemedView from '../components/ThemedView';
import ThemedText from '../components/ThemedText';
import Spacer from '../components/Spacer';
import { blogPosts } from '../constants/blogPosts';

const Blog = () => {
    return (
        <ThemedView style={styles.container}>
            <ThemedText title={true} style={styles.title}>
                Блогові записи
            </ThemedText>
            <Spacer />
            <ScrollView>
                {blogPosts.map((item) => (
                    <View key={item.id} style={styles.postContainer}>
                        <Text style={styles.postTitle}>{item.title}</Text>
                        <Text style={styles.postDate}>Дата: {item.date}</Text>
                        <Text style={styles.postContent}>{item.content}</Text>
                        <Text style={styles.postTags}>
                            Теги: {item.tags.join(', ')}
                        </Text>
                    </View>
                ))}
            </ScrollView>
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
    postContainer: {
        marginBottom: 20,
        padding: 15,
        borderWidth: 1,
        borderRadius: 20,
        backgroundColor: '#ffc400ff',
    },
    postTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    postDate: {
        fontSize: 14,
        color: 'gray',
        marginBottom: 10,
    },
    postContent: {
        fontSize: 18,
        marginBottom: 10,
    },
    postTags: {
        fontSize: 14,
        fontStyle: 'italic',
        color: '#555',
    },
    link: {
        marginTop: 20,
        fontSize: 20,
        textAlign: 'center',
    },
});

export default Blog;

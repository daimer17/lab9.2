import { useEffect, useState } from 'react';
import {
  FlatList,
  Text,
  View,
  TouchableOpacity,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';

export default function HomeScreen() {
  const [posts, setPosts] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/posts'
    );

    const data = await response.json();

    setPosts(data);
  }

  async function onRefresh() {
    setRefreshing(true);

    await loadPosts();

    setRefreshing(false);
  }

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.id.toString()}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
        />
      }
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() =>
            router.push({
              pathname: '/post',
              params: {
                title: item.title,
                body: item.body,
              },
            })
          }
        >
          <Text style={styles.title}>
            {item.title}
          </Text>

          <Text numberOfLines={2}>
            {item.body}
          </Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 10,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 3,
  },

  title: {
    fontWeight: 'bold',
    fontSize: 17,
    marginBottom: 5,
  },
});
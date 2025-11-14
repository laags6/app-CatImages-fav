import React, { useState } from 'react';
import { View, Image, StyleSheet, FlatList } from 'react-native';
import { Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { favorites } from './Gerador';

export default function Favoritos() {
  const [update, setUpdate] = useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => setUpdate(u => u + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  if (favorites.length === 0) {
    return (
      <View style={styles.container}>
        <Text variant='headlineMedium' style={styles.titulo}>
          Meus Favoritos
        </Text>
        <View style={styles.vazio}>
          <MaterialCommunityIcons name='heart-outline' size={60} color='#a4c2a1ff' />
          <Text>Nenhum favorito ainda</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text variant='headlineMedium' style={styles.titulo}>
        Favoritos ({favorites.length})
      </Text>
      <FlatList
        data={favorites}
        numColumns={2}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.favItem}>
            <Image source={{ uri: item.url }} style={styles.favImage} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  titulo: {
    textAlign: 'center',
    marginVertical: 20,
    color: '#115301ff',
    fontWeight: 'bold',
  },

  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  favItem: {
    width: '48%',
    height: 150,
    margin: '1%',
    borderRadius: 10,
    overflow: 'hidden',
  },
  favImage: {
    width: '100%',
    height: '100%',
  },
});
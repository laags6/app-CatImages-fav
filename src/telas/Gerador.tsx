import React, { useState } from 'react';
import { View, Image, StyleSheet, Alert } from 'react-native';
import { Text, Button, ActivityIndicator } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const API_KEY = 'live_OKrcQ5lnBnz7F151C6p1sB2fxVvZP16jRbDV8FCGwansffI98bTWwr4jKQ3Y3xAK';

interface Cat {
  id: string;
  url: string;
}

// Estado global compartilhado
export let favorites: Cat[] = [];

export default function Gerador() {
  const [cat, setCat] = useState<Cat | null>(null);
  const [loading, setLoading] = useState(false);

  async function getCat() {
    setLoading(true);
    try {
      const res = await fetch('https://api.thecatapi.com/v1/images/search', {
        headers: { 'x-api-key': API_KEY },
      });
      const data = await res.json();
      setCat(data[0]);
    } catch (err) {
      Alert.alert('Erro', 'Não consegui buscar o gatinho');
    }
    setLoading(false);
  }

  function addToFavorites() {
    if (cat) {
      const exists = favorites.find(f => f.id === cat.id);
      if (exists) {
        Alert.alert('Ops!', 'Esse gatinho já está nos favoritos');
      } else {
        favorites.push(cat);
        Alert.alert('Gatinho adicionado aos favoritos 🐱');
      }
    }
  }

  return (
    <View style={styles.container}>
      <Text variant='headlineMedium' style={styles.title}>
        Gerador de Gatinhos
      </Text>

      <View style={styles.box}>
        {loading ? (
          <ActivityIndicator size='large' color='#177537ff'/>
        ) : cat ? (
          <Image source={{ uri: cat.url }} style={styles.image} />
        ) : (
          <Text>Aperte o botão para gerar um gatinho!</Text>
        )}
      </View>

      {cat && (
        <Button 
          mode='contained' 
          onPress={addToFavorites} 
          style={styles.btnFav}
          labelStyle={styles.btnText}
          contentStyle={styles.btnFavContent}
          icon={() => <MaterialCommunityIcons name='cards-heart' size={20} color='#fff' />}
        >Favoritar
        </Button>
      )}

      <Button 
        mode='contained' 
        onPress={getCat} 
        style={styles.btnGerar}
        labelStyle={styles.btnText}
        contentStyle={styles.btnContent}>
        Gerar Gatinho
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    textAlign: 'center',
    marginVertical: 20,
    fontWeight: 'bold',
    color: '#115301ff',
  },

  box: {
    height: 300,
    backgroundColor: '#ffffffff',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  image: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },

  btnFav: {
    backgroundColor: '#177537ff',
    width: '40%',
    marginBottom: 12,
  },

  btnFavContent: {
    paddingVertical: 6,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  btnGerar: {
    backgroundColor: '#177537ff',
  },

  btnContent: {
    paddingVertical: 6,
  },

  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
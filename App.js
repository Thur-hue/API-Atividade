import React, { useState } from 'react';
import {StyleSheet,Text,View,TextInput,TouchableOpacity,Image,ActivityIndicator,ScrollView,StatusBar,Linking} from 'react-native';
import axios from 'axios';

export default function App() {
  const [username, setUsername] = useState('');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchUser = async () => {
    if (!username.trim()) return;

    setLoading(true);
    setError('');
    setUser(null);

    try {
      const response = await axios.get(`https://api.github.com/users/${username.trim()}`);
      setUser(response.data);
    } catch (err) {
      setError('Usuário não encontrado');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      <Text style={styles.title}> GitHub Profile </Text>

      <View style={styles.searchBox}>
        <TextInput
          style={styles.input}
          placeholder="Digite o username"
          placeholderTextColor="#666"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />
        <TouchableOpacity style={styles.button} onPress={searchUser}>
          <Text style={styles.buttonText}>Buscar</Text>
        </TouchableOpacity>
      </View>

      {loading && (
        <ActivityIndicator size="large" color="#00ffff" style={{ marginTop: 40 }} />
      )}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {user && (
        <ScrollView contentContainerStyle={styles.card}>
          <Image source={{ uri: user.avatar_url }} style={styles.avatar} />
          <Text style={styles.name}>{user.name || user.login}</Text>
          <Text style={styles.login}>@{user.login}</Text>
          {user.bio ? <Text style={styles.bio}>{user.bio}</Text> : null}

          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{user.followers}</Text>
              <Text style={styles.statLabel}>Seguidores</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{user.following}</Text>
              <Text style={styles.statLabel}>Seguindo</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{user.public_repos}</Text>
              <Text style={styles.statLabel}>Repos</Text>
            </View>
          </View>

          {user.location ? <Text style={styles.info}>📍 {user.location}</Text> : null}
          {user.company ? <Text style={styles.info}>🏢 {user.company}</Text> : null}
          {user.html_url ? (<TouchableOpacity onPress={() => Linking.openURL(user.html_url)}>
          <Text style={styles.link}>     🔗      Ver perfil no GitHub</Text>
          </TouchableOpacity>) : null}

        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    color: '#00ffff',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  searchBox: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#111',
    color: '#fff',
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#00ffff',
    marginRight: 10,
  },
  button: {
    backgroundColor: '#00ffff',
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderRadius: 8,
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  error: {
    color: '#ff5555',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
  },
  card: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#00ffff',
    marginBottom: 15,
  },
  name: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  login: {
    color: '#00ffff',
    fontSize: 16,
    marginBottom: 10,
  },
  bio: {
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  stats: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  stat: {
    alignItems: 'center',
    marginHorizontal: 15,
  },
  statNumber: {
    color: '#00ffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#888',
    fontSize: 13,
  },
  info: {
    color: '#aaa',
    fontSize: 15,
    marginTop: 6,
  },
});
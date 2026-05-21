import { useState } from 'react'
import {View, Text, TextInput, TouchableOpacity, StyleSheet, Switch} from 'react-native'

import { supabase } from '../services/supabase'

export default function AddGameScreen({ navigation }) {
  const [title, setTitle] = useState('')
  const [genre, setGenre] = useState('')
  const [platform, setPlatform] = useState('')
  const [isPublic, setIsPublic] = useState(false)

  async function handleAddGame() {
    const user = (await supabase.auth.getUser()).data.user

    const { error } = await supabase
      .from('games')
      .insert({
        title,
        genre,
        platform,
        is_public: isPublic,
        user_id: user.id,
      })

    if (error) {
      alert(error.message)
      return
    }

    alert('Jogo cadastrado!')

    navigation.goBack()
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nome do jogo"
        placeholderTextColor="#999"
        style={styles.input}
        onChangeText={setTitle}
      />

      <TextInput
        placeholder="Gênero"
        placeholderTextColor="#999"
        style={styles.input}
        onChangeText={setGenre}
      />

      <TextInput
        placeholder="Plataforma"
        placeholderTextColor="#999"
        style={styles.input}
        onChangeText={setPlatform}
      />

      <View style={styles.switchContainer}>
        <Text style={styles.text}>
          Público
        </Text>

        <Switch
          value={isPublic}
          onValueChange={setIsPublic}
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleAddGame}
      >
        <Text style={styles.buttonText}>
          Salvar
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 20,
  },

  input: {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  text: {
    color: '#fff',
    fontSize: 16,
  },

  button: {
    backgroundColor: '#00ff99',
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
})
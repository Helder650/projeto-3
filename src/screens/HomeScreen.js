import { useEffect, useState } from 'react'
import {View, FlatList, StyleSheet, TouchableOpacity, Text} from 'react-native'

import { supabase } from '../services/supabase'
import GameCard from '../components/GameCard'

export default function HomeScreen({ navigation }) {
  const [games, setGames] = useState([])

  useEffect(() => {
    fetchGames()
  }, [])

  async function fetchGames() {
    const user = (await supabase.auth.getUser()).data.user

    const { data, error } = await supabase
      .from('games')
      .select('*')
      .or(`is_public.eq.true,user_id.eq.${user.id}`)

    if (error) {
      console.log(error)
      return
    }

    setGames(data)
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('AddGame')}
      >
        <Text style={styles.buttonText}>
          Adicionar Jogo
        </Text>
      </TouchableOpacity>

      <FlatList
        data={games}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <GameCard game={item} />
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 15,
  },

  button: {
    backgroundColor: '#00ff99',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  buttonText: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
})
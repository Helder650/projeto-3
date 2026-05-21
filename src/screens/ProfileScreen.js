import { useEffect, useState } from 'react'
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native'

import { supabase } from '../services/supabase'

export default function ProfileScreen({ navigation }) {
  const [email, setEmail] = useState('')

  useEffect(() => {
    getUser()
  }, [])

  async function getUser() {
    const user = (await supabase.auth.getUser()).data.user

    setEmail(user.email)
  }

  async function handleLogout() {
    await supabase.auth.signOut()

    navigation.replace('Login')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Perfil
      </Text>

      <Text style={styles.email}>
        {email}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogout}
      >
        <Text style={styles.buttonText}>
          Sair
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    color: '#00ff99',
    fontSize: 28,
    fontWeight: 'bold',
  },

  email: {
    color: '#fff',
    marginVertical: 20,
    fontSize: 18,
  },

  button: {
    backgroundColor: '#00ff99',
    padding: 15,
    borderRadius: 10,
    width: 200,
  },

  buttonText: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
})
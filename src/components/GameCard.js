import { View, Text, StyleSheet } from 'react-native'

export default function GameCard({ game }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{game.title}</Text>

      <Text style={styles.text}>
        Gênero: {game.genre}
      </Text>

      <Text style={styles.text}>
        Plataforma: {game.platform}
      </Text>

      <Text style={styles.status}>
        {game.is_public ? 'Público' : 'Privado'}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1e1e1e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  title: {
    color: '#00ff99',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  text: {
    color: '#fff',
  },

  status: {
    marginTop: 5,
    color: '#aaa',
  },
})
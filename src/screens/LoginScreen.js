import { useState } from 'react'
import {View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native'

import { supabase } from '../services/supabase'

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    async function handleLogin() {
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        })

        if (error) {
            alert(error.message)
            return
        }

        navigation.replace('Tabs')
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>GameVault</Text>

            <TextInput
                placeholder="Email"
                placeholderTextColor="#999"
                style={styles.input}
                onChangeText={setEmail}
            />

            <TextInput
                placeholder="Senha"
                placeholderTextColor="#999"
                secureTextEntry
                style={styles.input}
                onChangeText={setPassword}
            />

            <TouchableOpacity
                style={styles.button}
                onPress={handleLogin}
            >
                <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => navigation.navigate('Register')}
            >
                <Text style={styles.link}>
                    Criar conta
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
        padding: 20,
    },

    title: {
        color: '#00ff99',
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30,
    },

    input: {
        backgroundColor: '#1e1e1e',
        color: '#fff',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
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

    link: {
        color: '#00ff99',
        textAlign: 'center',
        marginTop: 20,
    },
})
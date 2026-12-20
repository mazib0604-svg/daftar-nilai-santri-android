
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="#101010"
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.logo}>DSN</Text>

        <Text style={styles.title}>
          DAFTAR NILAI SANTRI
        </Text>

        <Text style={styles.subtitle}>
          Sistem Informasi Penilaian Santri
        </Text>

        <View style={styles.card}>
          <Text style={styles.heading}>
            Selamat Datang
          </Text>

          <Text style={styles.label}>Email</Text>

          <TextInput
            style={styles.input}
            placeholder="Masukkan email"
            placeholderTextColor="#888"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            returnKeyType="next"
          />

          <Text style={styles.label}>Password</Text>

          <TextInput
            style={styles.input}
            placeholder="Masukkan password"
            placeholderTextColor="#888"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            returnKeyType="done"
          />

          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              Alert.alert(
                'Info',
                'Login Supabase akan kita hubungkan pada tahap berikutnya.'
              )
            }
          >
            <Text style={styles.buttonText}>MASUK</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>
          DAFTAR NILAI SANTRI © 2026
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#101010'
  },

  container: {
    flex: 1
  },

  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    paddingVertical: 35
  },

  logo: {
    color: '#D6B45A',
    fontSize: 38,
    fontWeight: 'bold',
    textAlign: 'center'
  },

  title: {
    color: '#D6B45A',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10
  },

  subtitle: {
    color: '#aaa',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 35
  },

  card: {
    backgroundColor: '#1c1c1c',
    padding: 22,
    borderRadius: 16
  },

  heading: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 22
  },

  label: {
    color: '#D6B45A',
    marginBottom: 8
  },

  input: {
    backgroundColor: '#292929',
    color: '#fff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 18
  },

  button: {
    backgroundColor: '#D6B45A',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8
  },

  buttonText: {
    color: '#101010',
    fontWeight: 'bold'
  },

  footer: {
    color: '#777',
    textAlign: 'center',
    marginTop: 35,
    fontSize: 11
  }
});

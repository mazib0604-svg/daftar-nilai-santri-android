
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
  Platform,
  ActivityIndicator,
  Keyboard
} from 'react-native';

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://hwbbtmdpvbzxpxbtlhzy.supabase.co';
const SUPABASE_KEY = 'sb_publishable_GVYR-yPgJPEH9RPUznu0_Q_BKxsyMmZ';

const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  // PROSES LOGIN
  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Perhatian', 'Email dan password harus diisi.');
      return;
    }

    try {
      setLoading(true);
      Keyboard.dismiss();

      const { data, error } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: password
        });

      if (error) {
        Alert.alert('Login Gagal', error.message);
        return;
      }

      if (data.user) {
        setUser(data.user);
        setPassword('');
      }

    } catch (error) {
      Alert.alert('Kesalahan', error.message);
    } finally {
      setLoading(false);
    }
  };

  // PROSES LOGOUT
  const handleLogout = async () => {
    Alert.alert(
      'Keluar Aplikasi',
      'Apakah kamu yakin ingin keluar?',
      [
        {
          text: 'Batal',
          style: 'cancel'
        },
        {
          text: 'Keluar',
          style: 'destructive',
          onPress: async () => {
            try {
              const { error } = await supabase.auth.signOut();

              if (error) {
                Alert.alert('Gagal', error.message);
                return;
              }

              setUser(null);
              setEmail('');
              setPassword('');

            } catch (error) {
              Alert.alert('Kesalahan', error.message);
            }
          }
        }
      ]
    );
  };

  // MENU DASHBOARD
  const openMenu = (menu) => {
    Alert.alert(
      menu,
      'Menu ini akan kita lengkapi pada tahap berikutnya.'
    );
  };

  // TAMPILAN DASHBOARD SETELAH LOGIN
  if (user) {
    return (
      <View style={styles.screen}>
        <StatusBar
          barStyle="light-content"
          backgroundColor="#101010"
        />

        <ScrollView
          contentContainerStyle={styles.dashboardContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.dashboardHeader}>
            <View>
              <Text style={styles.logoSmall}>DSN</Text>
              <Text style={styles.dashboardTitle}>
                DAFTAR NILAI SANTRI
              </Text>
              <Text style={styles.dashboardSubtitle}>
                Sistem Informasi Penilaian Santri
              </Text>
            </View>

            <TouchableOpacity
              style={styles.logoutButton}
              onPress={handleLogout}
            >
              <Text style={styles.logoutText}>KELUAR</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.welcomeCard}>
            <Text style={styles.welcomeTitle}>
              Selamat Datang
            </Text>

            <Text style={styles.welcomeName}>
              Administrator
            </Text>

            <Text style={styles.welcomeEmail}>
              {user.email}
            </Text>
          </View>

          <Text style={styles.sectionTitle}>
            MENU UTAMA
          </Text>

          <View style={styles.menuGrid}>
            <TouchableOpacity
              style={styles.menuCard}
              onPress={() => openMenu('Data Santri')}
            >
              <Text style={styles.menuIcon}>♟</Text>
              <Text style={styles.menuTitle}>
                Data Santri
              </Text>
              <Text style={styles.menuDescription}>
                Kelola data santri
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuCard}
              onPress={() => openMenu('Input Nilai')}
            >
              <Text style={styles.menuIcon}>✎</Text>
              <Text style={styles.menuTitle}>
                Input Nilai
              </Text>
              <Text style={styles.menuDescription}>
                Masukkan nilai santri
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuCard}
              onPress={() => openMenu('Rekap Nilai')}
            >
              <Text style={styles.menuIcon}>▤</Text>
              <Text style={styles.menuTitle}>
                Rekap Nilai
              </Text>
              <Text style={styles.menuDescription}>
                Lihat hasil penilaian
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuCard}
              onPress={() => openMenu('Pengaturan')}
            >
              <Text style={styles.menuIcon}>⚙</Text>
              <Text style={styles.menuTitle}>
                Pengaturan
              </Text>
              <Text style={styles.menuDescription}>
                Pengaturan aplikasi
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.footer}>
            DAFTAR NILAI SANTRI © 2026
          </Text>
        </ScrollView>
      </View>
    );
  }

  // TAMPILAN LOGIN
  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="#101010"
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.loginContent}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets={true}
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
            onSubmitEditing={handleLogin}
          />

          <TouchableOpacity
            style={[
              styles.button,
              loading && styles.buttonDisabled
            ]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#101010" />
            ) : (
              <Text style={styles.buttonText}>MASUK</Text>
            )}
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

  loginContent: {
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

  buttonDisabled: {
    opacity: 0.6
  },

  buttonText: {
    color: '#101010',
    fontWeight: 'bold'
  },

  // DASHBOARD
  dashboardContent: {
    flexGrow: 1,
    padding: 22,
    paddingTop: 35
  },

  dashboardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28
  },

  logoSmall: {
    color: '#D6B45A',
    fontSize: 30,
    fontWeight: 'bold'
  },

  dashboardTitle: {
    color: '#D6B45A',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 5
  },

  dashboardSubtitle: {
    color: '#aaa',
    fontSize: 11,
    marginTop: 5
  },

  logoutButton: {
    borderWidth: 1,
    borderColor: '#D6B45A',
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderRadius: 8
  },

  logoutText: {
    color: '#D6B45A',
    fontSize: 11,
    fontWeight: 'bold'
  },

  welcomeCard: {
    backgroundColor: '#1c1c1c',
    padding: 20,
    borderRadius: 14,
    marginBottom: 30,
    borderLeftWidth: 3,
    borderLeftColor: '#D6B45A'
  },

  welcomeTitle: {
    color: '#aaa',
    fontSize: 13
  },

  welcomeName: {
    color: '#D6B45A',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 7
  },

  welcomeEmail: {
    color: '#bbb',
    fontSize: 12,
    marginTop: 6
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16
  },

  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },

  menuCard: {
    backgroundColor: '#242424',
    width: '48%',
    minHeight: 145,
    borderRadius: 13,
    padding: 16,
    marginBottom: 14,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#333'
  },

  menuIcon: {
    color: '#D6B45A',
    fontSize: 29,
    marginBottom: 12
  },

  menuTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold'
  },

  menuDescription: {
    color: '#aaa',
    fontSize: 11,
    marginTop: 6
  },

  footer: {
    color: '#777',
    textAlign: 'center',
    marginTop: 35,
    marginBottom: 15,
    fontSize: 11
  }
});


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

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState('dashboard');

  // DATA SANTRI
  const [students, setStudents] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);

  const [studentName, setStudentName] = useState('');
  const [studentNumber, setStudentNumber] = useState('');
  const [classId, setClassId] = useState('');

  // LOGIN
  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Perhatian', 'Email dan password harus diisi.');
      return;
    }

    try {
      setLoading(true);
      Keyboard.dismiss();

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password
      });

      if (error) throw error;

      if (data.user) {
        setUser(data.user);
        setPassword('');
        setScreen('dashboard');
      }
    } catch (error) {
      Alert.alert('Login Gagal', error.message);
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const handleLogout = async () => {
    Alert.alert('Keluar Aplikasi', 'Apakah kamu yakin ingin keluar?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Keluar',
        style: 'destructive',
        onPress: async () => {
          const { error } = await supabase.auth.signOut();

          if (error) {
            Alert.alert('Gagal', error.message);
            return;
          }

          setUser(null);
          setEmail('');
          setPassword('');
          setScreen('dashboard');
        }
      }
    ]);
  };

  // AMBIL DATA SANTRI
  const fetchStudents = async () => {
    try {
      setLoadingStudents(true);

      const { data, error } = await supabase
        .from('students')
        .select('id, name, student_number, class_id, created_at')
        .order('name', { ascending: true });

      if (error) throw error;

      setStudents(data || []);
    } catch (error) {
      Alert.alert('Gagal Memuat Data', error.message);
    } finally {
      setLoadingStudents(false);
    }
  };

  // BUKA DATA SANTRI
  const openStudents = () => {
    setScreen('students');
    setShowForm(false);
    fetchStudents();
  };

  // TAMBAH SANTRI
  const addStudent = async () => {
    if (!studentName.trim()) {
      Alert.alert('Perhatian', 'Nama santri harus diisi.');
      return;
    }

    if (!classId.trim()) {
      Alert.alert('Perhatian', 'ID kelas harus diisi.');
      return;
    }

    try {
      setLoadingStudents(true);
      Keyboard.dismiss();

      const { error } = await supabase
        .from('students')
        .insert({
          name: studentName.trim(),
          student_number: studentNumber.trim() || null,
          class_id: classId.trim()
        });

      if (error) throw error;

      Alert.alert('Berhasil', 'Data santri berhasil ditambahkan.');

      setStudentName('');
      setStudentNumber('');
      setClassId('');
      setShowForm(false);

      await fetchStudents();

    } catch (error) {
      Alert.alert('Gagal Menambahkan Santri', error.message);
    } finally {
      setLoadingStudents(false);
    }
  };

  const filteredStudents = students.filter(student =>
    (student.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (student.student_number || '').toLowerCase().includes(search.toLowerCase())
  );

  // HALAMAN LOGIN
  if (!user) {
    return (
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <StatusBar barStyle="light-content" backgroundColor="#101010" />

        <ScrollView
          contentContainerStyle={styles.loginContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.logo}>DSN</Text>
          <Text style={styles.title}>DAFTAR NILAI SANTRI</Text>
          <Text style={styles.subtitle}>
            Sistem Informasi Penilaian Santri
          </Text>

          <View style={styles.card}>
            <Text style={styles.heading}>Selamat Datang</Text>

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
              style={styles.button}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading
                ? <ActivityIndicator color="#101010" />
                : <Text style={styles.buttonText}>MASUK</Text>
              }
            </TouchableOpacity>
          </View>

          <Text style={styles.footer}>DAFTAR NILAI SANTRI © 2026</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  // HALAMAN DATA SANTRI
  if (screen === 'students') {
    return (
      <View style={styles.screen}>
        <StatusBar barStyle="light-content" backgroundColor="#101010" />

        <ScrollView
          contentContainerStyle={styles.pageContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity onPress={() => setScreen('dashboard')}>
            <Text style={styles.backText}>‹  KEMBALI KE DASHBOARD</Text>
          </TouchableOpacity>

          <Text style={styles.pageTitle}>DATA SANTRI</Text>
          <Text style={styles.pageSubtitle}>
            Pengelolaan data santri
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => setShowForm(!showForm)}
          >
            <Text style={styles.buttonText}>
              {showForm ? 'TUTUP FORM' : '+ TAMBAH SANTRI'}
            </Text>
          </TouchableOpacity>

          {showForm && (
            <View style={styles.card}>
              <Text style={styles.heading}>Tambah Santri</Text>

              <Text style={styles.label}>Nama Santri</Text>
              <TextInput
                style={styles.input}
                placeholder="Masukkan nama santri"
                placeholderTextColor="#888"
                value={studentName}
                onChangeText={setStudentName}
              />

              <Text style={styles.label}>Nomor Induk Santri</Text>
              <TextInput
                style={styles.input}
                placeholder="Masukkan nomor induk"
                placeholderTextColor="#888"
                value={studentNumber}
                onChangeText={setStudentNumber}
              />

              <Text style={styles.label}>ID Kelas</Text>
              <TextInput
                style={styles.input}
                placeholder="Masukkan ID kelas"
                placeholderTextColor="#888"
                value={classId}
                onChangeText={setClassId}
                autoCapitalize="none"
              />

              <TouchableOpacity
                style={styles.button}
                onPress={addStudent}
                disabled={loadingStudents}
              >
                {loadingStudents
                  ? <ActivityIndicator color="#101010" />
                  : <Text style={styles.buttonText}>SIMPAN SANTRI</Text>
                }
              </TouchableOpacity>
            </View>
          )}

          <Text style={styles.sectionTitle}>DAFTAR SANTRI</Text>

          <TextInput
            style={styles.input}
            placeholder="Cari nama atau nomor induk..."
            placeholderTextColor="#888"
            value={search}
            onChangeText={setSearch}
          />

          <TouchableOpacity
            style={styles.refreshButton}
            onPress={fetchStudents}
          >
            <Text style={styles.refreshText}>↻  MUAT ULANG DATA</Text>
          </TouchableOpacity>

          {loadingStudents && students.length === 0 ? (
            <ActivityIndicator color="#D6B45A" size="large" />
          ) : filteredStudents.length === 0 ? (
            <Text style={styles.emptyText}>
              Belum ada data santri.
            </Text>
          ) : (
            filteredStudents.map((student) => (
              <View style={styles.studentCard} key={student.id}>
                <Text style={styles.studentName}>
                  {student.name}
                </Text>

                <Text style={styles.studentInfo}>
                  NIS: {student.student_number || '-'}
                </Text>

                <Text style={styles.studentInfo}>
                  ID Kelas: {student.class_id}
                </Text>
              </View>
            ))
          )}

          <Text style={styles.footer}>DAFTAR NILAI SANTRI © 2026</Text>
        </ScrollView>
      </View>
    );
  }

  // DASHBOARD
  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="#101010" />

      <ScrollView contentContainerStyle={styles.pageContent}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logoSmall}>DSN</Text>
            <Text style={styles.dashboardTitle}>DAFTAR NILAI SANTRI</Text>
            <Text style={styles.dashboardSubtitle}>
              Sistem Informasi Penilaian Santri
            </Text>
          </View>

          <TouchableOpacity onPress={handleLogout}>
            <Text style={styles.logoutText}>KELUAR</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>Selamat Datang</Text>
          <Text style={styles.welcomeName}>Pengguna</Text>
          <Text style={styles.welcomeEmail}>{user.email}</Text>
        </View>

        <Text style={styles.sectionTitle}>MENU UTAMA</Text>

        <View style={styles.menuGrid}>
          <TouchableOpacity
            style={styles.menuCard}
            onPress={openStudents}
          >
            <Text style={styles.menuIcon}>♟</Text>
            <Text style={styles.menuTitle}>Data Santri</Text>
            <Text style={styles.menuDescription}>Kelola data santri</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuCard}
            onPress={() => Alert.alert('Input Nilai', 'Akan kita buat berikutnya.')}
          >
            <Text style={styles.menuIcon}>✎</Text>
            <Text style={styles.menuTitle}>Input Nilai</Text>
            <Text style={styles.menuDescription}>Masukkan nilai santri</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuCard}
            onPress={() => Alert.alert('Rekap Nilai', 'Akan kita buat berikutnya.')}
          >
            <Text style={styles.menuIcon}>▤</Text>
            <Text style={styles.menuTitle}>Rekap Nilai</Text>
            <Text style={styles.menuDescription}>Lihat hasil penilaian</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuCard}
            onPress={() => Alert.alert('Pengaturan', 'Akan kita buat berikutnya.')}
          >
            <Text style={styles.menuIcon}>⚙</Text>
            <Text style={styles.menuTitle}>Pengaturan</Text>
            <Text style={styles.menuDescription}>Pengaturan aplikasi</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>DAFTAR NILAI SANTRI © 2026</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#101010'
  },

  loginContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    paddingVertical: 35
  },

  pageContent: {
    flexGrow: 1,
    padding: 22,
    paddingTop: 35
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
    padding: 20,
    borderRadius: 15,
    marginTop: 20,
    marginBottom: 20
  },

  heading: {
    color: '#fff',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 20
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
    marginBottom: 16
  },

  button: {
    backgroundColor: '#D6B45A',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20
  },

  buttonText: {
    color: '#101010',
    fontWeight: 'bold'
  },

  logoSmall: {
    color: '#D6B45A',
    fontSize: 30,
    fontWeight: 'bold'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28
  },

  dashboardTitle: {
    color: '#D6B45A',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 5
  },

  dashboardSubtitle: {
    color: '#aaa',
    fontSize: 11,
    marginTop: 5
  },

  logoutText: {
    color: '#D6B45A',
    fontWeight: 'bold',
    borderWidth: 1,
    borderColor: '#D6B45A',
    padding: 10,
    borderRadius: 8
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
    color: '#aaa'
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
    marginTop: 20,
    marginBottom: 15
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

  backText: {
    color: '#D6B45A',
    fontWeight: 'bold',
    marginBottom: 25
  },

  pageTitle: {
    color: '#D6B45A',
    fontSize: 25,
    fontWeight: 'bold'
  },

  pageSubtitle: {
    color: '#aaa',
    marginTop: 7,
    marginBottom: 20
  },

  refreshButton: {
    alignSelf: 'flex-end',
    padding: 10,
    marginBottom: 12
  },

  refreshText: {
    color: '#D6B45A',
    fontSize: 12,
    fontWeight: 'bold'
  },

  studentCard: {
    backgroundColor: '#242424',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#333'
  },

  studentName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 7
  },

  studentInfo: {
    color: '#aaa',
    fontSize: 12,
    marginTop: 3
  },

  emptyText: {
    color: '#aaa',
    textAlign: 'center',
    marginTop: 25
  },

  footer: {
    color: '#777',
    textAlign: 'center',
    marginTop: 35,
    marginBottom: 15,
    fontSize: 11
  }
});

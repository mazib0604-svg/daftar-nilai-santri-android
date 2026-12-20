
import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  StatusBar, Alert, ScrollView, KeyboardAvoidingView,
  Platform, ActivityIndicator, Keyboard, BackHandler
} from 'react-native';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SUPABASE_URL = 'https://hwbbtmdpvbzxpxbtlhzy.supabase.co';
const SUPABASE_KEY = 'sb_publishable_GVYR-yPgJPEH9RPUznu0_Q_BKxsyMmZ';
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState('dashboard');
  const [authChecking, setAuthChecking] = useState(true);

useEffect(() => {
  const backAction = () => {
    // Jika keyboard terbuka, biarkan Android menutup keyboard
    if (Keyboard.isVisible()) {
      return false;
    }

    // Tutup dropdown terlebih dahulu
    if (inputDropdown) {
      setInputDropdown('');
      return true;
    }

    if (recapDropdown) {
      setRecapDropdown('');
      return true;
    }

    if (showClassOptions) {
      setShowClassOptions(false);
      return true;
    }

    if (showTeacherClassOptions) {
      setShowTeacherClassOptions(false);
      return true;
    }

    // Jika berada di halaman login
    if (!user) {
      return true;
    }

    // Jika berada di halaman selain dashboard
    if (screen !== 'dashboard') {
      setScreen('dashboard');
      return true;
    }

    // Jika berada di dashboard, konfirmasi keluar
    Alert.alert(
      'Keluar Aplikasi',
      'Apakah kamu yakin ingin keluar dari aplikasi?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Keluar',
          style: 'destructive',
          onPress: () => BackHandler.exitApp()
        }
      ]
    );

    return true;
  };

  const backHandler = BackHandler.addEventListener(
    'hardwareBackPress',
    backAction
  );

  return () => backHandler.remove();
}, [
  screen,
  user,
  inputDropdown,
  recapDropdown,
  showClassOptions,
  showTeacherClassOptions
]);

useEffect(() => {
  let isMounted = true;

  const checkSession = async () => {
    const { data, error } = await supabase.auth.getSession();

    if (!isMounted) return;

    if (error) {
      Alert.alert('Gagal Memeriksa Login', error.message);
    }

    setUser(data.session?.user ?? null);
    setAuthChecking(false);
  };

  checkSession();

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    if (isMounted) {
      setUser(session?.user ?? null);
      setAuthChecking(false);
    }
  });

  return () => {
    isMounted = false;
    subscription.unsubscribe();
  };
}, []);

  // DATA SANTRI
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [loadingClasses, setLoadingClasses] = useState(false);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [showClassOptions, setShowClassOptions] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [studentNumber, setStudentNumber] = useState('');
  const [selectedClassId, setSelectedClassId] = useState('');
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [showAddClassForm, setShowAddClassForm] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [savingClass, setSavingClass] = useState(false);
  const [showClassManagement, setShowClassManagement] = useState(false);

  // PENGATURAN
  const [settingType, setSettingType] = useState('');
  const [settingItems, setSettingItems] = useState([]);
  const [settingName, setSettingName] = useState('');
  const [editingSettingId, setEditingSettingId] = useState(null);
  const [loadingSettings, setLoadingSettings] = useState(false);
  const [showSettingForm, setShowSettingForm] = useState(false);

  // INPUT NILAI
  const [inputSubjects, setInputSubjects] = useState([]);
  const [inputTypes, setInputTypes] = useState([]);
  const [inputClassId, setInputClassId] = useState('');
  const [inputSubjectId, setInputSubjectId] = useState('');
  const [inputAssessmentType, setInputAssessmentType] = useState('');
  const [academicYear, setAcademicYear] = useState('2026/2027');
  const [semester, setSemester] = useState('Ganjil');
  const [inputStudents, setInputStudents] = useState([]);
  const [scores, setScores] = useState({});
  const [existingGrades, setExistingGrades] = useState({});
  const [inputDropdown, setInputDropdown] = useState('');
  const [loadingInput, setLoadingInput] = useState(false);
  const [savingGrades, setSavingGrades] = useState(false);

  // REKAP NILAI
  const [recapSubjects, setRecapSubjects] = useState([]);
  const [recapTypes, setRecapTypes] = useState([]);
  const [recapClassId, setRecapClassId] = useState('');
  const [recapSubjectId, setRecapSubjectId] = useState('');
  const [recapAssessmentType, setRecapAssessmentType] = useState('');
  const [recapYear, setRecapYear] = useState('2026/2027');
  const [recapSemester, setRecapSemester] = useState('Ganjil');
  const [recapStudents, setRecapStudents] = useState([]);
  const [recapDropdown, setRecapDropdown] = useState('');
  const [loadingRecap, setLoadingRecap] = useState(false);

  // GURU & KELAS
  const [teachers, setTeachers] = useState([]);
  const [teacherAssignments, setTeacherAssignments] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [teacherClassId, setTeacherClassId] = useState('');
  const [showTeacherClassOptions, setShowTeacherClassOptions] = useState(false);
  const [loadingTeachers, setLoadingTeachers] = useState(false);
  const [savingTeacherClass, setSavingTeacherClass] = useState(false);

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
        email: email.trim(), password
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
        text: 'Keluar', style: 'destructive',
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

  // KELAS
  const fetchClasses = async () => {
    try {
      setLoadingClasses(true);
      const { data, error } = await supabase
        .from('classes').select('id, name').order('name');
      if (error) throw error;
      setClasses(data || []);
    } catch (error) {
      Alert.alert('Gagal Memuat Kelas', error.message);
    } finally {
      setLoadingClasses(false);
    }
  };
  const addClass = async () => {
  const className = newClassName.trim();

  if (!className) {
    Alert.alert('Perhatian', 'Nama kelas harus diisi.');
    return;
  }

  try {
    setSavingClass(true);
    Keyboard.dismiss();

    // Periksa apakah nama kelas sudah tersedia
    const { data: existingClass, error: checkError } = await supabase
      .from('classes')
      .select('id, name')
      .ilike('name', className);

    if (checkError) throw checkError;

    if (existingClass && existingClass.length > 0) {
      Alert.alert('Informasi', 'Kelas tersebut sudah tersedia.');
      return;
    }

    // Simpan kelas baru ke Supabase
    const { error } = await supabase
      .from('classes')
      .insert({ name: className });

    if (error) throw error;

    setNewClassName('');
    setShowAddClassForm(false);

    await fetchClasses();

    Alert.alert('Berhasil', 'Kelas baru berhasil ditambahkan.');
  } catch (error) {
    Alert.alert('Gagal Menambahkan Kelas', error.message);
  } finally {
    setSavingClass(false);
  }
};

  // SANTRI
  const fetchStudents = async () => {
    try {
      setLoadingStudents(true);
      const { data, error } = await supabase
        .from('students')
        .select('id, name, student_number, class_id, created_at')
        .order('name');
      if (error) throw error;
      setStudents(data || []);
    } catch (error) {
      Alert.alert('Gagal Memuat Data', error.message);
    } finally {
      setLoadingStudents(false);
    }
  };

  const openStudents = () => {
    setScreen('students');
    resetStudentForm();
    fetchClasses();
    fetchStudents();
  };

  const resetStudentForm = () => {
    setStudentName('');
    setStudentNumber('');
    setSelectedClassId('');
    setEditingStudentId(null);
    setShowForm(false);
    setShowClassOptions(false);
  };

  const openAddForm = () => {
    resetStudentForm();
    setShowForm(true);
  };

  const addStudent = async () => {
    if (!studentName.trim() || !selectedClassId) {
      Alert.alert('Perhatian', 'Nama santri dan kelas harus diisi.');
      return;
    }
    try {
      setLoadingStudents(true);
      Keyboard.dismiss();
      const selectedClass = classes.find(
        item => String(item.id) === String(selectedClassId)
      );
      if (!selectedClass) throw new Error('Kelas tidak ditemukan.');

      const { error } = await supabase.from('students').insert({
        name: studentName.trim(),
        student_number: studentNumber.trim() || null,
        class_id: selectedClass.id
      });
      if (error) throw error;

      resetStudentForm();
      await fetchStudents();
      Alert.alert('Berhasil', 'Data santri berhasil ditambahkan.');
    } catch (error) {
      Alert.alert('Gagal Menambahkan Santri', error.message);
    } finally {
      setLoadingStudents(false);
    }
  };

  const openEditForm = student => {
    setStudentName(student.name || '');
    setStudentNumber(student.student_number || '');
    setSelectedClassId(student.class_id || '');
    setEditingStudentId(student.id);
    setShowForm(true);
  };

  const updateStudent = async () => {
    if (!studentName.trim() || !selectedClassId) {
      Alert.alert('Perhatian', 'Nama santri dan kelas harus diisi.');
      return;
    }
    try {
      setLoadingStudents(true);
      const selectedClass = classes.find(
        item => String(item.id) === String(selectedClassId)
      );
      if (!selectedClass) throw new Error('Kelas tidak ditemukan.');

      const { error } = await supabase.from('students').update({
        name: studentName.trim(),
        student_number: studentNumber.trim() || null,
        class_id: selectedClass.id
      }).eq('id', editingStudentId);
      if (error) throw error;

      resetStudentForm();
      await fetchStudents();
      Alert.alert('Berhasil', 'Data santri diperbarui.');
    } catch (error) {
      Alert.alert('Gagal Mengubah Data', error.message);
    } finally {
      setLoadingStudents(false);
    }
  };

  const deleteStudent = student => {
    Alert.alert('Hapus Data Santri',
      `Hapus data ${student.name}? Nilai milik santri ini juga akan dihapus.`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus', style: 'destructive',
          onPress: async () => {
            try {
              setLoadingStudents(true);
              const { error: gradeError } = await supabase
                .from('grades').delete().eq('student_id', student.id);
              if (gradeError) throw gradeError;

              const { error } = await supabase
                .from('students').delete().eq('id', student.id);
              if (error) throw error;

              await fetchStudents();
              Alert.alert('Berhasil', 'Data santri dihapus.');
            } catch (error) {
              Alert.alert('Gagal Menghapus Data', error.message);
            } finally {
              setLoadingStudents(false);
            }
          }
        }
      ]
    );
  };

  const getClassName = classId => {
    const found = classes.find(
      item => String(item.id) === String(classId)
    );
    return found ? found.name : '-';
  };

  const filteredStudents = students.filter(student => {
    const keyword = search.toLowerCase().trim();
    return (
      (student.name || '').toLowerCase().includes(keyword) ||
      (student.student_number || '').toLowerCase().includes(keyword)
    );
  });

  // PENGATURAN
  const openSettings = () => {
    setScreen('settings');
    setSettingType('');
    setSettingName('');
    setEditingSettingId(null);
    setShowSettingForm(false);
  };

  const fetchSettings = async type => {
    const table = type === 'subjects' ? 'subjects' : 'assessment_types';
    try {
      setLoadingSettings(true);
      const { data, error } = await supabase
        .from(table).select('id, name').order('name');
      if (error) throw error;
      setSettingItems(data || []);
    } catch (error) {
      Alert.alert('Gagal Memuat Data', error.message);
    } finally {
      setLoadingSettings(false);
    }
  };

  const chooseSetting = type => {
    setSettingType(type);
    setSettingName('');
    setEditingSettingId(null);
    setShowSettingForm(false);
    fetchSettings(type);
  };

  const resetSettingForm = () => {
    setSettingName('');
    setEditingSettingId(null);
    setShowSettingForm(false);
  };

  const saveSetting = async () => {
    if (!settingName.trim()) {
      Alert.alert('Perhatian', 'Nama harus diisi.');
      return;
    }

    const table = settingType === 'subjects'
      ? 'subjects' : 'assessment_types';
    const wasEditing = !!editingSettingId;

    try {
      setLoadingSettings(true);
      Keyboard.dismiss();

      let result;
      if (wasEditing) {
        result = await supabase.from(table)
          .update({ name: settingName.trim() })
          .eq('id', editingSettingId);
      } else {
        result = await supabase.from(table)
          .insert({ name: settingName.trim() });
      }

      if (result.error) throw result.error;

      resetSettingForm();
      await fetchSettings(settingType);
      Alert.alert('Berhasil',
        wasEditing ? 'Data berhasil diperbarui.' : 'Data berhasil ditambahkan.'
      );
    } catch (error) {
      Alert.alert('Gagal Menyimpan', error.message);
    } finally {
      setLoadingSettings(false);
    }
  };

  const editSetting = item => {
    setSettingName(item.name);
    setEditingSettingId(item.id);
    setShowSettingForm(true);
  };

  const deleteSetting = item => {
    const table = settingType === 'subjects'
      ? 'subjects' : 'assessment_types';

    Alert.alert('Hapus Data',
      `Apakah kamu yakin ingin menghapus "${item.name}"?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus', style: 'destructive',
          onPress: async () => {
            try {
              setLoadingSettings(true);
              const { error } = await supabase
                .from(table).delete().eq('id', item.id);
              if (error) throw error;
              await fetchSettings(settingType);
              Alert.alert('Berhasil', 'Data berhasil dihapus.');
            } catch (error) {
              Alert.alert('Gagal Menghapus', error.message);
            } finally {
              setLoadingSettings(false);
            }
          }
        }
      ]
    );
  };

  // INPUT NILAI
  const openInput = async () => {
    setScreen('input');
    setInputClassId('');
    setInputSubjectId('');
    setInputAssessmentType('');
    setInputStudents([]);
    setScores({});
    setExistingGrades({});
    setInputDropdown('');

    try {
      setLoadingInput(true);
      const [classResult, subjectResult, typeResult] = await Promise.all([
        supabase.from('classes').select('id, name').order('name'),
        supabase.from('subjects').select('id, name').order('name'),
        supabase.from('assessment_types').select('id, name').order('name')
      ]);

      if (classResult.error) throw classResult.error;
      if (subjectResult.error) throw subjectResult.error;
      if (typeResult.error) throw typeResult.error;

      setClasses(classResult.data || []);
      setInputSubjects(subjectResult.data || []);
      setInputTypes(typeResult.data || []);
    } catch (error) {
      Alert.alert('Gagal Memuat Data Input Nilai', error.message);
    } finally {
      setLoadingInput(false);
    }
  };

  const loadInputStudents = async (
    classId, subjectId, assessmentType, year, semesterValue
  ) => {
    if (!classId) {
      setInputStudents([]);
      setScores({});
      setExistingGrades({});
      return;
    }

    try {
      setLoadingInput(true);
      const { data: studentData, error: studentError } = await supabase
        .from('students')
        .select('id, name, student_number, class_id')
        .eq('class_id', classId)
        .order('name');

      if (studentError) throw studentError;
      setInputStudents(studentData || []);

      if (!subjectId || !assessmentType || !year.trim() || !semesterValue) {
        setScores({});
        setExistingGrades({});
        return;
      }

      const { data: gradeData, error: gradeError } = await supabase
        .from('grades')
        .select('id, student_id, score')
        .eq('class_id', classId)
        .eq('subject_id', subjectId)
        .eq('assessment_type', assessmentType)
        .eq('academic_year', year.trim())
        .eq('semester', semesterValue);

      if (gradeError) throw gradeError;

      const gradeMap = {};
      const scoreMap = {};
      (gradeData || []).forEach(item => {
        gradeMap[String(item.student_id)] = item;
        scoreMap[String(item.student_id)] =
          item.score === null ? '' : String(item.score);
      });

      setExistingGrades(gradeMap);
      setScores(scoreMap);
    } catch (error) {
      Alert.alert('Gagal Memuat Santri atau Nilai', error.message);
    } finally {
      setLoadingInput(false);
    }
  };

  const changeInputSelection = async (field, value) => {
    setInputDropdown('');

    const nextClass = field === 'class' ? value : inputClassId;
    const nextSubject = field === 'subject' ? value : inputSubjectId;
    const nextType = field === 'type' ? value : inputAssessmentType;
    const nextYear = field === 'year' ? value : academicYear;
    const nextSemester = field === 'semester' ? value : semester;

    if (field === 'class') setInputClassId(value);
    if (field === 'subject') setInputSubjectId(value);
    if (field === 'type') setInputAssessmentType(value);
    if (field === 'year') setAcademicYear(value);
    if (field === 'semester') setSemester(value);

    await loadInputStudents(
      nextClass, nextSubject, nextType, nextYear, nextSemester
    );
  };

  const saveGrades = async () => {
    if (
      !inputClassId || !inputSubjectId ||
      !inputAssessmentType || !academicYear.trim() || !semester
    ) {
      Alert.alert('Perhatian', 'Lengkapi semua informasi penilaian.');
      return;
    }

    if (inputStudents.length === 0) {
      Alert.alert('Perhatian', 'Tidak ada santri pada kelas ini.');
      return;
    }

    const entries = inputStudents.filter(student =>
      scores[String(student.id)] !== undefined &&
      String(scores[String(student.id)]).trim() !== ''
    );

    if (entries.length === 0) {
      Alert.alert('Perhatian', 'Masukkan minimal satu nilai santri.');
      return;
    }

    for (const student of entries) {
      const value = Number(scores[String(student.id)]);
      if (!Number.isFinite(value) || value < 0 || value > 100) {
        Alert.alert('Nilai Tidak Valid',
          `Nilai ${student.name} harus berupa angka antara 0 sampai 100.`);
        return;
      }
    }

    Alert.alert('Simpan Nilai',
      `Simpan nilai untuk ${entries.length} santri?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Simpan',
          onPress: async () => {
            try {
              setSavingGrades(true);
              Keyboard.dismiss();

              for (const student of entries) {
                const studentId = String(student.id);
                const gradeValue = Number(scores[studentId]);
                const existing = existingGrades[studentId];
                let result;

                if (existing) {
                  result = await supabase.from('grades')
                    .update({ score: gradeValue })
                    .eq('id', existing.id);
                } else {
                  result = await supabase.from('grades').insert({
                    student_id: student.id,
                    subject_id: inputSubjectId,
                    class_id: inputClassId,
                    academic_year: academicYear.trim(),
                    semester,
                    assessment_type: inputAssessmentType,
                    score: gradeValue,
                    created_by: user.id
                  });
                }
                if (result.error) throw result.error;
              }

              await loadInputStudents(
                inputClassId, inputSubjectId,
                inputAssessmentType, academicYear, semester
              );
              Alert.alert('Berhasil', 'Nilai santri berhasil disimpan.');
            } catch (error) {
              Alert.alert('Gagal Menyimpan Nilai', error.message);
            } finally {
              setSavingGrades(false);
            }
          }
        }
      ]
    );
  };

  // REKAP NILAI
  const openRecap = async () => {
    setScreen('recap');
    setRecapClassId('');
    setRecapSubjectId('');
    setRecapAssessmentType('');
    setRecapYear('2026/2027');
    setRecapSemester('Ganjil');
    setRecapStudents([]);
    setRecapDropdown('');

    try {
      setLoadingRecap(true);
      const [classResult, subjectResult, typeResult] = await Promise.all([
        supabase.from('classes').select('id, name').order('name'),
        supabase.from('subjects').select('id, name').order('name'),
        supabase.from('assessment_types').select('id, name').order('name')
      ]);

      if (classResult.error) throw classResult.error;
      if (subjectResult.error) throw subjectResult.error;
      if (typeResult.error) throw typeResult.error;

      setClasses(classResult.data || []);
      setRecapSubjects(subjectResult.data || []);
      setRecapTypes(typeResult.data || []);
    } catch (error) {
      Alert.alert('Gagal Memuat Filter Rekap', error.message);
    } finally {
      setLoadingRecap(false);
    }
  };

  const loadRecap = async (
    classId, subjectId, assessmentType, year, semesterValue
  ) => {
    if (!classId || !subjectId || !assessmentType ||
        !year.trim() || !semesterValue) {
      setRecapStudents([]);
      return;
    }

    try {
      setLoadingRecap(true);

      const [studentResult, gradeResult] = await Promise.all([
        supabase.from('students')
          .select('id, name, student_number')
          .eq('class_id', classId)
          .order('name'),
        supabase.from('grades')
          .select('student_id, score')
          .eq('class_id', classId)
          .eq('subject_id', subjectId)
          .eq('assessment_type', assessmentType)
          .eq('academic_year', year.trim())
          .eq('semester', semesterValue)
      ]);

      if (studentResult.error) throw studentResult.error;
      if (gradeResult.error) throw gradeResult.error;

      const gradeMap = {};
      (gradeResult.data || []).forEach(item => {
        gradeMap[String(item.student_id)] = item.score;
      });

      const result = (studentResult.data || []).map(student => ({
        ...student,
        score: gradeMap[String(student.id)] ?? null
      }));

      setRecapStudents(result);
    } catch (error) {
      setRecapStudents([]);
      Alert.alert('Gagal Memuat Rekap Nilai', error.message);
    } finally {
      setLoadingRecap(false);
    }
  };

  const changeRecapSelection = async (field, value) => {
    setRecapDropdown('');

    const nextClass = field === 'class' ? value : recapClassId;
    const nextSubject = field === 'subject' ? value : recapSubjectId;
    const nextType = field === 'type' ? value : recapAssessmentType;
    const nextYear = field === 'year' ? value : recapYear;
    const nextSemester = field === 'semester' ? value : recapSemester;

    if (field === 'class') setRecapClassId(value);
    if (field === 'subject') setRecapSubjectId(value);
    if (field === 'type') setRecapAssessmentType(value);
    if (field === 'year') setRecapYear(value);
    if (field === 'semester') setRecapSemester(value);

    await loadRecap(
      nextClass, nextSubject, nextType, nextYear, nextSemester
    );
  };

  const renderInputDropdown = (field, label, value, options, valueKey) => (
    <View style={styles.inputSelectWrap}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setInputDropdown(
          inputDropdown === field ? '' : field
        )}
      >
        <Text style={styles.dropdownText}>
          {value || `Pilih ${label.toLowerCase()}`}
        </Text>
        <Text style={styles.dropdownArrow}>
          {inputDropdown === field ? '▲' : '▼'}
        </Text>
      </TouchableOpacity>

      {inputDropdown === field && (
        <View style={styles.dropdownList}>
          {options.length === 0 ? (
            <Text style={styles.noClassText}>Belum ada data.</Text>
          ) : options.map((item, index) => (
            <TouchableOpacity
              key={String(item[valueKey]) + '-' + index}
              style={styles.dropdownOption}
              onPress={() => changeInputSelection(field, item[valueKey])}
            >
              <Text style={styles.dropdownOptionText}>
                {item.label || item.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

  const renderRecapDropdown = (field, label, value, options, valueKey) => (
    <View style={styles.inputSelectWrap}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setRecapDropdown(
          recapDropdown === field ? '' : field
        )}
      >
        <Text style={styles.dropdownText}>
          {value || `Pilih ${label.toLowerCase()}`}
        </Text>
        <Text style={styles.dropdownArrow}>
          {recapDropdown === field ? '▲' : '▼'}
        </Text>
      </TouchableOpacity>

      {recapDropdown === field && (
        <View style={styles.dropdownList}>
          {options.length === 0 ? (
            <Text style={styles.noClassText}>Belum ada data.</Text>
          ) : options.map((item, index) => (
            <TouchableOpacity
              key={String(item[valueKey]) + '-' + index}
              style={styles.dropdownOption}
              onPress={() => changeRecapSelection(field, item[valueKey])}
            >
              <Text style={styles.dropdownOptionText}>
                {item.label || item.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

  const getSelectedName = (list, id) => {
    const found = list.find(item => String(item.id) === String(id));
    return found ? found.name : '';
  };

  // GURU & KELAS
  const openTeachers = async () => {
    setScreen('teachers');
    setSelectedTeacher(null);
    setTeacherAssignments([]);
    setTeacherClassId('');
    setShowTeacherClassOptions(false);

    await Promise.all([fetchTeachers(), fetchClasses()]);
  };

  const fetchTeachers = async () => {
    try {
      setLoadingTeachers(true);
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, role, status')
        .in('role', ['guru', 'teacher'])
        .order('full_name');

      if (error) throw error;
      setTeachers(data || []);
    } catch (error) {
      Alert.alert('Gagal Memuat Guru', error.message);
    } finally {
      setLoadingTeachers(false);
    }
  };

  const openTeacherDetail = async teacher => {
    setSelectedTeacher(teacher);
    setTeacherClassId('');
    setShowTeacherClassOptions(false);
    await fetchTeacherAssignments(teacher.id);
  };

  const fetchTeacherAssignments = async teacherId => {
    try {
      setLoadingTeachers(true);
      const { data, error } = await supabase
        .from('teacher_classes')
        .select('id, teacher_id, class_id')
        .eq('teacher_id', teacherId);

      if (error) throw error;
      setTeacherAssignments(data || []);
    } catch (error) {
      Alert.alert('Gagal Memuat Penugasan', error.message);
    } finally {
      setLoadingTeachers(false);
    }
  };

  const addTeacherClass = async () => {
    if (!selectedTeacher || !teacherClassId) {
      Alert.alert('Perhatian', 'Pilih kelas terlebih dahulu.');
      return;
    }

    const alreadyAssigned = teacherAssignments.some(
      item => String(item.class_id) === String(teacherClassId)
    );

    if (alreadyAssigned) {
      Alert.alert('Informasi', 'Guru sudah mendapatkan kelas tersebut.');
      return;
    }

    const selectedClass = classes.find(
      item => String(item.id) === String(teacherClassId)
    );

    if (!selectedClass) {
      Alert.alert('Perhatian', 'Kelas tidak ditemukan.');
      return;
    }

    try {
      setSavingTeacherClass(true);
      Keyboard.dismiss();

      const { error } = await supabase
        .from('teacher_classes')
        .insert({
          teacher_id: selectedTeacher.id,
          class_id: selectedClass.id
        });

      if (error) throw error;

      setTeacherClassId('');
      setShowTeacherClassOptions(false);
      await fetchTeacherAssignments(selectedTeacher.id);

      Alert.alert('Berhasil', 'Kelas berhasil ditambahkan ke guru.');
    } catch (error) {
      Alert.alert('Gagal Menambahkan Kelas', error.message);
    } finally {
      setSavingTeacherClass(false);
    }
  };

  const deleteTeacherClass = assignment => {
    const className = getClassName(assignment.class_id);

    Alert.alert(
      'Hapus Penugasan',
      `Hapus kelas ${className} dari guru ini?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoadingTeachers(true);

              const { error } = await supabase
                .from('teacher_classes')
                .delete()
                .eq('id', assignment.id);

              if (error) throw error;

              await fetchTeacherAssignments(selectedTeacher.id);
              Alert.alert('Berhasil', 'Penugasan kelas berhasil dihapus.');
            } catch (error) {
              Alert.alert('Gagal Menghapus Penugasan', error.message);
            } finally {
              setLoadingTeachers(false);
            }
          }
        }
      ]
    );
  };

// MEMERIKSA SESI LOGIN
if (authChecking) {
  return (
    <View style={{
      flex: 1,
      backgroundColor: '#101010',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <ActivityIndicator size="large" color="#D6B45A" />
      <Text style={{ color: '#D6B45A', marginTop: 15 }}>
        Memeriksa sesi login...
      </Text>
    </View>
  );
}

// LOGIN SCREEN
if (!user) {
    return (
      <KeyboardAvoidingView style={styles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <StatusBar barStyle="light-content" backgroundColor="#101010" />
        <ScrollView contentContainerStyle={styles.loginContent}
          keyboardShouldPersistTaps="handled">
          <Text style={styles.logo}>DNS</Text>
          <Text style={styles.title}>DAFTAR NILAI SANTRI</Text>
          <Text style={styles.subtitle}>
            Sistem Informasi Penilaian Santri
          </Text>
          <View style={styles.card}>
            <Text style={styles.heading}>Selamat Datang</Text>
            <Text style={styles.label}>Email</Text>
            <TextInput style={styles.input}
              placeholder="Masukkan email" placeholderTextColor="#888"
              value={email} onChangeText={setEmail}
              autoCapitalize="none" keyboardType="email-address"
              returnKeyType="next" />
            <Text style={styles.label}>Password</Text>
            <TextInput style={styles.input}
              placeholder="Masukkan password" placeholderTextColor="#888"
              secureTextEntry value={password}
              onChangeText={setPassword} returnKeyType="done"
              onSubmitEditing={handleLogin} />
            <TouchableOpacity style={styles.button}
              onPress={handleLogin} disabled={loading}>
              {loading ? <ActivityIndicator color="#101010" /> :
                <Text style={styles.buttonText}>MASUK</Text>}
            </TouchableOpacity>
          </View>
          <Text style={styles.footer}>DAFTAR NILAI SANTRI © 2026</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  // HALAMAN GURU & KELAS
  if (screen === 'teachers') {
    return (
      <View style={styles.screen}>
        <StatusBar barStyle="light-content" backgroundColor="#101010" />
        <ScrollView
          contentContainerStyle={styles.pageContent}
          keyboardShouldPersistTaps="handled"
        >
          <TouchableOpacity onPress={() => {
            setSelectedTeacher(null);
            setScreen('dashboard');
          }}>
            <Text style={styles.backText}>‹ KEMBALI KE DASHBOARD</Text>
          </TouchableOpacity>

          <Text style={styles.pageTitle}>GURU & KELAS</Text>
          <Text style={styles.pageSubtitle}>
            Pengaturan pembagian kelas untuk setiap guru
          </Text>

          {!selectedTeacher ? (
            <>
              <Text style={styles.sectionTitle}>DAFTAR GURU</Text>

              <TouchableOpacity
                style={styles.refreshButton}
                onPress={fetchTeachers}
              >
                <Text style={styles.refreshText}>↻ MUAT ULANG GURU</Text>
              </TouchableOpacity>

              {loadingTeachers ? (
                <ActivityIndicator color="#D6B45A" size="large" />
              ) : teachers.length === 0 ? (
                <Text style={styles.emptyText}>
                  Belum ada akun guru pada tabel profiles.
                </Text>
              ) : (
                teachers.map(teacher => (
                  <TouchableOpacity
                    key={String(teacher.id)}
                    style={styles.studentCard}
                    onPress={() => openTeacherDetail(teacher)}
                  >
                    <Text style={styles.studentName}>
                      {teacher.full_name || 'Nama belum diisi'}
                    </Text>
                    <Text style={styles.studentInfo}>
                      Peran: {teacher.role}
                    </Text>
                    <Text style={styles.studentInfo}>
                      Status: {teacher.status || '-'}
                    </Text>
                    <Text style={styles.teacherOpenText}>
                      ATUR KELAS  ›
                    </Text>
                  </TouchableOpacity>
                ))
              )}
            </>
          ) : (
            <>
              <TouchableOpacity onPress={() => {
                setSelectedTeacher(null);
                setTeacherAssignments([]);
              }}>
                <Text style={styles.backText}>
                  ‹ KEMBALI KE DAFTAR GURU
                </Text>
              </TouchableOpacity>

              <View style={styles.welcomeCard}>
                <Text style={styles.welcomeTitle}>GURU TERPILIH</Text>
                <Text style={styles.welcomeName}>
                  {selectedTeacher.full_name || 'Nama belum diisi'}
                </Text>
              </View>

              <Text style={styles.sectionTitle}>TAMBAHKAN KELAS</Text>
              <Text style={styles.label}>Pilih Kelas</Text>

              <TouchableOpacity
                style={styles.dropdown}
                onPress={() => setShowTeacherClassOptions(
                  !showTeacherClassOptions
                )}
              >
                <Text style={styles.dropdownText}>
                  {teacherClassId
                    ? getClassName(teacherClassId)
                    : 'Pilih kelas untuk guru'}
                </Text>
                <Text style={styles.dropdownArrow}>
                  {showTeacherClassOptions ? '▲' : '▼'}
                </Text>
              </TouchableOpacity>

              {showTeacherClassOptions && (
                <View style={styles.dropdownList}>
                  {classes.length === 0 ? (
                    <Text style={styles.noClassText}>
                      Belum ada kelas.
                    </Text>
                  ) : (
                    classes.map(item => (
                      <TouchableOpacity
                        key={String(item.id)}
                        style={styles.dropdownOption}
                        onPress={() => {
                          setTeacherClassId(item.id);
                          setShowTeacherClassOptions(false);
                        }}
                      >
                        <Text style={styles.dropdownOptionText}>
                          {item.name}
                        </Text>
                      </TouchableOpacity>
                    ))
                  )}
                </View>
              )}

              <TouchableOpacity
                style={styles.button}
                onPress={addTeacherClass}
                disabled={savingTeacherClass}
              >
                {savingTeacherClass ? (
                  <ActivityIndicator color="#101010" />
                ) : (
                  <Text style={styles.buttonText}>
                    TAMBAHKAN KELAS
                  </Text>
                )}
              </TouchableOpacity>

              <Text style={styles.sectionTitle}>KELAS YANG DIAMPU</Text>

              {loadingTeachers ? (
                <ActivityIndicator color="#D6B45A" size="large" />
              ) : teacherAssignments.length === 0 ? (
                <Text style={styles.emptyText}>
                  Guru ini belum memiliki kelas.
                </Text>
              ) : (
                teacherAssignments.map(item => (
                  <View style={styles.studentCard} key={String(item.id)}>
                    <Text style={styles.studentName}>
                      {getClassName(item.class_id)}
                    </Text>
                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={() => deleteTeacherClass(item)}
                    >
                      <Text style={styles.actionText}>
                        HAPUS PENUGASAN
                      </Text>
                    </TouchableOpacity>
                  </View>
                ))
              )}
            </>
          )}

          <Text style={styles.footer}>DAFTAR NILAI SANTRI © 2026</Text>
        </ScrollView>
      </View>
    );
  }

  // HALAMAN DATA SANTRI
  if (screen === 'students') {
    return (
      <View style={styles.screen}>
        <StatusBar barStyle="light-content" backgroundColor="#101010" />
        <ScrollView contentContainerStyle={styles.pageContent}
          keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={() => {
            resetStudentForm(); setScreen('dashboard');
          }}>
            <Text style={styles.backText}>‹ KEMBALI KE DASHBOARD</Text>
          </TouchableOpacity>
          <Text style={styles.pageTitle}>DATA SANTRI</Text>
          <Text style={styles.pageSubtitle}>Pengelolaan data santri</Text>
          <TouchableOpacity style={styles.button}
            onPress={showForm ? resetStudentForm : openAddForm}>
            <Text style={styles.buttonText}>
              {showForm ? 'TUTUP FORM' : '+ TAMBAH SANTRI'}
            </Text>
          </TouchableOpacity>

          {showForm && <View style={styles.card}>
            <Text style={styles.heading}>
              {editingStudentId ? 'Edit Data Santri' : 'Tambah Santri'}
            </Text>
            <Text style={styles.label}>Nama Santri</Text>
            <TextInput style={styles.input}
              placeholder="Masukkan nama santri"
              placeholderTextColor="#888" value={studentName}
              onChangeText={setStudentName} />
            <Text style={styles.label}>Nomor Induk Santri</Text>
            <TextInput style={styles.input}
              placeholder="Masukkan nomor induk"
              placeholderTextColor="#888" value={studentNumber}
              onChangeText={setStudentNumber} />
            <Text style={styles.label}>Pilih Kelas</Text>
            <TouchableOpacity style={styles.dropdown}
              onPress={() => setShowClassOptions(!showClassOptions)}
              disabled={loadingClasses}>
              <Text style={styles.dropdownText}>
                {loadingClasses ? 'Memuat kelas...' :
                  selectedClassId ? getClassName(selectedClassId) :
                    'Pilih kelas santri'}
              </Text>
              <Text style={styles.dropdownArrow}>
                {showClassOptions ? '▲' : '▼'}
              </Text>
            </TouchableOpacity>
            {showClassOptions && <View style={styles.dropdownList}>
              {classes.length === 0 ?
                <Text style={styles.noClassText}>Belum ada kelas.</Text> :
                classes.map(item => (
                  <TouchableOpacity key={String(item.id)}
                    style={styles.dropdownOption}
                    onPress={() => {
                      setSelectedClassId(item.id);
                      setShowClassOptions(false);
                    }}>
                    <Text style={styles.dropdownOptionText}>{item.name}</Text>
                    {String(selectedClassId) === String(item.id) &&
                      <Text style={styles.selectedMark}>✓</Text>}
                  </TouchableOpacity>
                ))}
            </View>}
            <TouchableOpacity style={styles.button}
              onPress={editingStudentId ? updateStudent : addStudent}
              disabled={loadingStudents || loadingClasses}>
              {loadingStudents ? <ActivityIndicator color="#101010" /> :
                <Text style={styles.buttonText}>
                  {editingStudentId ? 'SIMPAN PERUBAHAN' : 'SIMPAN SANTRI'}
                </Text>}
            </TouchableOpacity>
            {editingStudentId && <TouchableOpacity
              style={styles.cancelButton} onPress={resetStudentForm}>
              <Text style={styles.cancelButtonText}>BATAL EDIT</Text>
            </TouchableOpacity>}
          </View>}

          <Text style={styles.sectionTitle}>DAFTAR SANTRI</Text>
          <TextInput style={styles.input}
            placeholder="Cari nama atau nomor induk..."
            placeholderTextColor="#888" value={search}
            onChangeText={setSearch} />
          <TouchableOpacity style={styles.refreshButton}
            onPress={() => { fetchClasses(); fetchStudents(); }}>
            <Text style={styles.refreshText}>↻ MUAT ULANG DATA</Text>
          </TouchableOpacity>

          {loadingStudents && students.length === 0 ?
            <ActivityIndicator color="#D6B45A" size="large" /> :
            filteredStudents.length === 0 ?
              <Text style={styles.emptyText}>
                {search ? 'Santri tidak ditemukan.' : 'Belum ada data santri.'}
              </Text> :
              filteredStudents.map(student => (
                <View style={styles.studentCard} key={student.id}>
                  <Text style={styles.studentName}>{student.name}</Text>
                  <Text style={styles.studentInfo}>
                    NIS: {student.student_number || '-'}
                  </Text>
                  <Text style={styles.studentInfo}>
                    Kelas: {getClassName(student.class_id)}
                  </Text>
                  <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.editButton}
                      onPress={() => openEditForm(student)}>
                      <Text style={styles.actionText}>EDIT</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.deleteButton}
                      onPress={() => deleteStudent(student)}>
                      <Text style={styles.actionText}>HAPUS</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
          <Text style={styles.footer}>DAFTAR NILAI SANTRI © 2026</Text>
        </ScrollView>
      </View>
    );
  }

  // HALAMAN PENGATURAN
  if (screen === 'settings') {
    return (
      <View style={styles.screen}>
        <StatusBar barStyle="light-content" backgroundColor="#101010" />
        <ScrollView contentContainerStyle={styles.pageContent}
          keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={() => setScreen('dashboard')}>
            <Text style={styles.backText}>‹ KEMBALI KE DASHBOARD</Text>
          </TouchableOpacity>
          <Text style={styles.pageTitle}>PENGATURAN</Text>
          <Text style={styles.pageSubtitle}>
            Kelola data pendukung penilaian
          </Text>

          {!settingType ? <>
  <TouchableOpacity
    style={styles.settingCard}
    onPress={() => chooseSetting('subjects')}
  >
    <Text style={styles.menuIcon}>▤</Text>
    <Text style={styles.menuTitle}>MATA PELAJARAN</Text>
    <Text style={styles.menuDescription}>
      Tambah dan kelola daftar mata pelajaran
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.settingCard}
    onPress={() => chooseSetting('assessment_types')}
  >
    <Text style={styles.menuIcon}>✎</Text>
    <Text style={styles.menuTitle}>JENIS PENILAIAN</Text>
    <Text style={styles.menuDescription}>
      Tambah dan kelola jenis penilaian
    </Text>
  </TouchableOpacity>

  {/* MENU PENGELOLAAN KELAS */}
  <TouchableOpacity
    style={styles.settingCard}
    onPress={() => {
      setShowClassManagement(!showClassManagement);
      if (!showClassManagement) fetchClasses();
    }}
  >
    <Text style={styles.menuIcon}>▦</Text>
    <Text style={styles.menuTitle}>PENGELOLAAN KELAS</Text>
    <Text style={styles.menuDescription}>
      Tambah dan lihat daftar kelas yang tersedia
    </Text>
  </TouchableOpacity>

  {/* ISI PENGELOLAAN KELAS */}
  {showClassManagement && (
    <View style={styles.card}>
      <Text style={styles.heading}>PENGELOLAAN KELAS</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setShowAddClassForm(!showAddClassForm)}
      >
        <Text style={styles.buttonText}>
          {showAddClassForm ? 'TUTUP FORM KELAS' : '+ TAMBAH KELAS'}
        </Text>
      </TouchableOpacity>

      {showAddClassForm && (
        <>
          <Text style={styles.label}>Nama Kelas Baru</Text>
          <TextInput
            style={styles.input}
            placeholder="Contoh: Kelas 1"
            placeholderTextColor="#888"
            value={newClassName}
            onChangeText={setNewClassName}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={addClass}
            disabled={savingClass}
          >
            {savingClass ? (
              <ActivityIndicator color="#101010" />
            ) : (
              <Text style={styles.buttonText}>SIMPAN KELAS</Text>
            )}
          </TouchableOpacity>
        </>
      )}

      <Text style={styles.sectionTitle}>DAFTAR KELAS</Text>

      {loadingClasses ? (
        <ActivityIndicator color="#D6B45A" />
      ) : classes.length === 0 ? (
        <Text style={styles.emptyText}>Belum ada kelas.</Text>
      ) : (
        classes.map(item => (
          <View style={styles.studentCard} key={String(item.id)}>
            <Text style={styles.studentName}>{item.name}</Text>
          </View>
        ))
      )}

      <TouchableOpacity
        style={styles.refreshButton}
        onPress={fetchClasses}
      >
        <Text style={styles.refreshText}>↻ MUAT ULANG KELAS</Text>
      </TouchableOpacity>
    </View>
  )}
</> : <>
            <TouchableOpacity onPress={() => {
              setSettingType('');
              resetSettingForm();
            }}>
              <Text style={styles.backText}>‹ PILIH PENGATURAN LAIN</Text>
            </TouchableOpacity>
            <Text style={styles.sectionTitle}>
              {settingType === 'subjects'
                ? 'DAFTAR MATA PELAJARAN' : 'DAFTAR JENIS PENILAIAN'}
            </Text>
            <TouchableOpacity style={styles.button}
              onPress={() => {
                setSettingName('');
                setEditingSettingId(null);
                setShowSettingForm(!showSettingForm);
              }}>
              <Text style={styles.buttonText}>
                {showSettingForm ? 'TUTUP FORM' : '+ TAMBAH DATA'}
              </Text>
            </TouchableOpacity>

            {showSettingForm && <View style={styles.card}>
              <Text style={styles.heading}>
                {editingSettingId ? 'Edit Data' : 'Tambah Data Baru'}
              </Text>
              <Text style={styles.label}>Nama</Text>
              <TextInput style={styles.input}
                placeholder="Masukkan nama"
                placeholderTextColor="#888"
                value={settingName} onChangeText={setSettingName} />
              <TouchableOpacity style={styles.button}
                onPress={saveSetting} disabled={loadingSettings}>
                {loadingSettings ?
                  <ActivityIndicator color="#101010" /> :
                  <Text style={styles.buttonText}>SIMPAN</Text>}
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelButton}
                onPress={resetSettingForm}>
                <Text style={styles.cancelButtonText}>BATAL</Text>
              </TouchableOpacity>
            </View>}

            {loadingSettings && settingItems.length === 0 ?
              <ActivityIndicator color="#D6B45A" size="large" /> :
              settingItems.length === 0 ?
                <Text style={styles.emptyText}>Belum ada data.</Text> :
                settingItems.map(item => (
                  <View style={styles.studentCard} key={item.id}>
                    <Text style={styles.studentName}>{item.name}</Text>
                    <View style={styles.actionRow}>
                      <TouchableOpacity style={styles.editButton}
                        onPress={() => editSetting(item)}>
                        <Text style={styles.actionText}>EDIT</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.deleteButton}
                        onPress={() => deleteSetting(item)}>
                        <Text style={styles.actionText}>HAPUS</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
          </>}
          <Text style={styles.footer}>DAFTAR NILAI SANTRI © 2026</Text>
        </ScrollView>
      </View>
    );
  }

  // HALAMAN INPUT NILAI
  if (screen === 'input') {
    const classOptions = classes.map(item => ({
      ...item, label: item.name, value: item.id
    }));
    const subjectOptions = inputSubjects.map(item => ({
      ...item, label: item.name, value: item.id
    }));
    const typeOptions = inputTypes.map(item => ({
      ...item, label: item.name, value: item.name
    }));
    const semesterOptions = [
      { label: 'Ganjil', value: 'Ganjil' },
      { label: 'Genap', value: 'Genap' }
    ];

    return (
      <View style={styles.screen}>
        <StatusBar barStyle="light-content" backgroundColor="#101010" />
        <ScrollView contentContainerStyle={styles.pageContent}
          keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={() => setScreen('dashboard')}>
            <Text style={styles.backText}>‹ KEMBALI KE DASHBOARD</Text>
          </TouchableOpacity>

          <Text style={styles.pageTitle}>INPUT NILAI</Text>
          <Text style={styles.pageSubtitle}>
            Masukkan nilai santri berdasarkan kelas dan mata pelajaran
          </Text>

          {loadingInput && inputStudents.length === 0 &&
            <ActivityIndicator color="#D6B45A" size="large" />}

          <View style={styles.card}>
            <Text style={styles.heading}>Informasi Penilaian</Text>
            {renderInputDropdown('class', 'Kelas',
              getSelectedName(classes, inputClassId), classOptions, 'value')}
            {renderInputDropdown('subject', 'Mata Pelajaran',
              getSelectedName(inputSubjects, inputSubjectId), subjectOptions, 'value')}
            {renderInputDropdown('type', 'Jenis Penilaian',
              inputAssessmentType, typeOptions, 'value')}

            <Text style={styles.label}>Tahun Ajaran</Text>
            <TextInput style={styles.input}
              placeholder="Contoh: 2026/2027"
              placeholderTextColor="#888"
              value={academicYear}
              onChangeText={value => setAcademicYear(value)} />

            {renderInputDropdown('semester', 'Semester',
              semester, semesterOptions, 'value')}
            <TouchableOpacity style={styles.refreshButton}
              onPress={() => loadInputStudents(
                inputClassId, inputSubjectId, inputAssessmentType,
                academicYear, semester
              )}>
              <Text style={styles.refreshText}>MUAT ULANG DAFTAR NILAI</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>DAFTAR NILAI SANTRI</Text>

          {!inputClassId ? (
            <Text style={styles.emptyText}>Pilih kelas terlebih dahulu.</Text>
          ) : !inputSubjectId || !inputAssessmentType ? (
            <Text style={styles.emptyText}>
              Lengkapi mata pelajaran dan jenis penilaian.
            </Text>
          ) : loadingInput ? (
            <ActivityIndicator color="#D6B45A" size="large" />
          ) : inputStudents.length === 0 ? (
            <Text style={styles.emptyText}>Belum ada santri pada kelas ini.</Text>
          ) : (
            <>
              {inputStudents.map((student, index) => (
                <View style={styles.gradeCard} key={String(student.id)}>
                  <View style={styles.gradeStudentInfo}>
                    <Text style={styles.gradeNumber}>{index + 1}.</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.studentName}>{student.name}</Text>
                      <Text style={styles.studentInfo}>
                        NIS: {student.student_number || '-'}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.label}>Nilai (0–100)</Text>
                  <TextInput style={styles.scoreInput}
                    placeholder="Masukkan nilai"
                    placeholderTextColor="#888"
                    keyboardType="decimal-pad"
                    value={scores[String(student.id)] || ''}
                    onChangeText={value => setScores(previous => ({
                      ...previous, [String(student.id)]: value
                    }))} />
                  {existingGrades[String(student.id)] && (
                    <Text style={styles.savedLabel}>
                      Nilai sebelumnya tersimpan
                    </Text>
                  )}
                </View>
              ))}
              <TouchableOpacity style={styles.button}
                onPress={saveGrades} disabled={savingGrades}>
                {savingGrades
                  ? <ActivityIndicator color="#101010" />
                  : <Text style={styles.buttonText}>SIMPAN SEMUA NILAI</Text>}
              </TouchableOpacity>
            </>
          )}
          <Text style={styles.footer}>DAFTAR NILAI SANTRI © 2026</Text>
        </ScrollView>
      </View>
    );
  }

  // HALAMAN REKAP NILAI
  if (screen === 'recap') {
    const classOptions = classes.map(item => ({
      ...item, label: item.name, value: item.id
    }));
    const subjectOptions = recapSubjects.map(item => ({
      ...item, label: item.name, value: item.id
    }));
    const typeOptions = recapTypes.map(item => ({
      ...item, label: item.name, value: item.name
    }));
    const semesterOptions = [
      { label: 'Ganjil', value: 'Ganjil' },
      { label: 'Genap', value: 'Genap' }
    ];

    const scoredStudents = recapStudents.filter(
      item => item.score !== null && item.score !== undefined
    );
    const totalScore = scoredStudents.reduce(
      (sum, item) => sum + Number(item.score), 0
    );
    const average = scoredStudents.length
      ? (totalScore / scoredStudents.length).toFixed(2)
      : '-';

    return (
      <View style={styles.screen}>
        <StatusBar barStyle="light-content" backgroundColor="#101010" />
        <ScrollView contentContainerStyle={styles.pageContent}
          keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={() => setScreen('dashboard')}>
            <Text style={styles.backText}>‹ KEMBALI KE DASHBOARD</Text>
          </TouchableOpacity>

          <Text style={styles.pageTitle}>REKAP NILAI</Text>
          <Text style={styles.pageSubtitle}>
            Lihat hasil penilaian santri berdasarkan pilihan
          </Text>

          <View style={styles.card}>
            <Text style={styles.heading}>Filter Rekap Nilai</Text>

            {renderRecapDropdown('class', 'Kelas',
              getSelectedName(classes, recapClassId), classOptions, 'value')}

            {renderRecapDropdown('subject', 'Mata Pelajaran',
              getSelectedName(recapSubjects, recapSubjectId),
              subjectOptions, 'value')}

            {renderRecapDropdown('type', 'Jenis Penilaian',
              recapAssessmentType, typeOptions, 'value')}

            <Text style={styles.label}>Tahun Ajaran</Text>
            <TextInput style={styles.input}
              placeholder="Contoh: 2026/2027"
              placeholderTextColor="#888"
              value={recapYear}
              onChangeText={value => setRecapYear(value)} />

            {renderRecapDropdown('semester', 'Semester',
              recapSemester, semesterOptions, 'value')}

            <TouchableOpacity style={styles.button}
              disabled={loadingRecap}
              onPress={() => loadRecap(
                recapClassId, recapSubjectId, recapAssessmentType,
                recapYear, recapSemester
              )}>
              {loadingRecap
                ? <ActivityIndicator color="#101010" />
                : <Text style={styles.buttonText}>TAMPILKAN REKAP</Text>}
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>HASIL REKAP NILAI</Text>

          {!recapClassId || !recapSubjectId || !recapAssessmentType ? (
            <Text style={styles.emptyText}>
              Pilih kelas, mata pelajaran, dan jenis penilaian terlebih dahulu.
            </Text>
          ) : loadingRecap ? (
            <ActivityIndicator color="#D6B45A" size="large" />
          ) : recapStudents.length === 0 ? (
            <Text style={styles.emptyText}>
              Belum ada santri atau data nilai pada pilihan ini.
            </Text>
          ) : (
            <>
              <View style={styles.recapSummary}>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>JUMLAH SANTRI</Text>
                  <Text style={styles.summaryValue}>
                    {recapStudents.length}
                  </Text>
                </View>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>SUDAH DINILAI</Text>
                  <Text style={styles.summaryValue}>
                    {scoredStudents.length}
                  </Text>
                </View>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>RATA-RATA</Text>
                  <Text style={styles.summaryValue}>{average}</Text>
                </View>
              </View>

              {recapStudents.map((student, index) => (
                <View style={styles.recapCard} key={String(student.id)}>
                  <View style={styles.recapStudentRow}>
                    <Text style={styles.gradeNumber}>{index + 1}.</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.studentName}>{student.name}</Text>
                      <Text style={styles.studentInfo}>
                        NIS: {student.student_number || '-'}
                      </Text>
                    </View>
                    <View style={styles.scoreBadge}>
                      <Text style={styles.recapScore}>
                        {student.score === null ? '-' : student.score}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </>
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
            <Text style={styles.logoSmall}>DNS</Text>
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
          <TouchableOpacity style={styles.menuCard}
            onPress={openStudents}>
            <Text style={styles.menuIcon}>♟</Text>
            <Text style={styles.menuTitle}>Data Santri</Text>
            <Text style={styles.menuDescription}>Kelola data santri</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuCard}
            onPress={openInput}>
            <Text style={styles.menuIcon}>✎</Text>
            <Text style={styles.menuTitle}>Input Nilai</Text>
            <Text style={styles.menuDescription}>Masukkan nilai santri</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuCard}
            onPress={openRecap}>
            <Text style={styles.menuIcon}>▤</Text>
            <Text style={styles.menuTitle}>Rekap Nilai</Text>
            <Text style={styles.menuDescription}>Lihat hasil penilaian</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuCard}
            onPress={openSettings}>
            <Text style={styles.menuIcon}>⚙</Text>
            <Text style={styles.menuTitle}>Pengaturan</Text>
            <Text style={styles.menuDescription}>Pengaturan aplikasi</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuCard}
            onPress={openTeachers}>
            <Text style={styles.menuIcon}>♙</Text>
            <Text style={styles.menuTitle}>Guru & Kelas</Text>
            <Text style={styles.menuDescription}>
              Atur kelas yang diampu guru
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>DAFTAR NILAI SANTRI © 2026</Text>
      </ScrollView>
    </View>
  );
}

// STYLE
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#101010' },
  loginContent: {
    flexGrow: 1, justifyContent: 'center',
    padding: 24, paddingVertical: 35
  },
  pageContent: { flexGrow: 1, padding: 22, paddingTop: 35 },
  logo: {
    color: '#D6B45A', fontSize: 38,
    fontWeight: 'bold', textAlign: 'center'
  },
  title: {
    color: '#D6B45A', fontSize: 20,
    fontWeight: 'bold', textAlign: 'center', marginTop: 10
  },
  subtitle: {
    color: '#aaa', textAlign: 'center',
    marginTop: 8, marginBottom: 35
  },
  card: {
    backgroundColor: '#1c1c1c', padding: 20,
    borderRadius: 15, marginTop: 20, marginBottom: 20
  },
  heading: {
    color: '#fff', fontSize: 19,
    fontWeight: 'bold', marginBottom: 20
  },
  label: { color: '#D6B45A', marginBottom: 8 },
  input: {
    backgroundColor: '#292929', color: '#fff',
    padding: 14, borderRadius: 8, marginBottom: 16
  },
  button: {
    backgroundColor: '#D6B45A', padding: 15,
    borderRadius: 8, alignItems: 'center',
    marginTop: 10, marginBottom: 20
  },
  buttonText: { color: '#101010', fontWeight: 'bold' },
  dropdown: {
    backgroundColor: '#292929', padding: 15,
    borderRadius: 8, marginBottom: 12,
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', borderWidth: 1, borderColor: '#444'
  },
  dropdownText: { color: '#fff', fontSize: 14, flex: 1 },
  dropdownArrow: { color: '#D6B45A', fontSize: 12, marginLeft: 10 },
  dropdownList: {
    backgroundColor: '#242424', borderRadius: 8,
    borderWidth: 1, borderColor: '#444',
    marginBottom: 15, overflow: 'hidden'
  },
  dropdownOption: {
    padding: 14, borderBottomWidth: 1,
    borderBottomColor: '#3a3a3a',
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center'
  },
  dropdownOptionText: { color: '#fff', fontSize: 14 },
  selectedMark: { color: '#D6B45A', fontWeight: 'bold', fontSize: 17 },
  noClassText: { color: '#aaa', padding: 15, fontSize: 12 },
  logoSmall: { color: '#D6B45A', fontSize: 30, fontWeight: 'bold' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 28
  },
  dashboardTitle: {
    color: '#D6B45A', fontSize: 16,
    fontWeight: 'bold', marginTop: 5
  },
  dashboardSubtitle: { color: '#aaa', fontSize: 11, marginTop: 5 },
  logoutText: {
    color: '#D6B45A', fontWeight: 'bold',
    borderWidth: 1, borderColor: '#D6B45A',
    padding: 10, borderRadius: 8
  },
  welcomeCard: {
    backgroundColor: '#1c1c1c', padding: 20,
    borderRadius: 14, marginBottom: 30,
    borderLeftWidth: 3, borderLeftColor: '#D6B45A'
  },
  welcomeTitle: { color: '#aaa' },
  welcomeName: {
    color: '#D6B45A', fontSize: 21,
    fontWeight: 'bold', marginTop: 7
  },
  welcomeEmail: { color: '#bbb', fontSize: 12, marginTop: 6 },
  sectionTitle: {
    color: '#fff', fontSize: 16,
    fontWeight: 'bold', marginTop: 20, marginBottom: 15
  },
  menuGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    justifyContent: 'space-between'
  },
  menuCard: {
    backgroundColor: '#242424', width: '48%',
    minHeight: 145, borderRadius: 13, padding: 16,
    marginBottom: 14, justifyContent: 'center',
    borderWidth: 1, borderColor: '#333'
  },
  settingCard: {
    backgroundColor: '#242424', padding: 20,
    borderRadius: 13, marginBottom: 15,
    borderWidth: 1, borderColor: '#333'
  },
  menuIcon: { color: '#D6B45A', fontSize: 29, marginBottom: 12 },
  menuTitle: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  menuDescription: { color: '#aaa', fontSize: 11, marginTop: 6 },
  backText: { color: '#D6B45A', fontWeight: 'bold', marginBottom: 25 },
  pageTitle: { color: '#D6B45A', fontSize: 25, fontWeight: 'bold' },
  pageSubtitle: { color: '#aaa', marginTop: 7, marginBottom: 20 },
  refreshButton: { alignSelf: 'flex-end', padding: 10, marginBottom: 12 },
  refreshText: { color: '#D6B45A', fontSize: 12, fontWeight: 'bold' },
  studentCard: {
    backgroundColor: '#242424', padding: 16,
    borderRadius: 10, marginBottom: 10,
    borderWidth: 1, borderColor: '#333'
  },
  studentName: {
    color: '#fff', fontSize: 16,
    fontWeight: 'bold', marginBottom: 7
  },
  studentInfo: { color: '#aaa', fontSize: 12, marginTop: 3 },
  actionRow: { flexDirection: 'row', marginTop: 15, gap: 10 },
  editButton: {
    flex: 1, backgroundColor: '#D6B45A',
    padding: 11, borderRadius: 7, alignItems: 'center'
  },
  deleteButton: {
    flex: 1, backgroundColor: '#8B3030',
    padding: 11, borderRadius: 7, alignItems: 'center'
  },
  actionText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  cancelButton: {
    padding: 12, borderRadius: 8,
    borderWidth: 1, borderColor: '#777',
    alignItems: 'center', marginBottom: 10
  },
  cancelButtonText: { color: '#ccc', fontWeight: 'bold' },
  emptyText: { color: '#aaa', textAlign: 'center', marginTop: 25 },
  footer: {
    color: '#777', textAlign: 'center',
    marginTop: 35, marginBottom: 15, fontSize: 11
  },
  inputSelectWrap: { marginBottom: 5 },
  gradeCard: {
    backgroundColor: '#242424', padding: 16,
    borderRadius: 10, marginBottom: 12,
    borderWidth: 1, borderColor: '#333'
  },
  gradeStudentInfo: {
    flexDirection: 'row', alignItems: 'center',
    marginBottom: 15
  },
  gradeNumber: {
    color: '#D6B45A', fontWeight: 'bold',
    fontSize: 16, marginRight: 10
  },
  scoreInput: {
    backgroundColor: '#292929', color: '#fff',
    padding: 13, borderRadius: 8,
    borderWidth: 1, borderColor: '#444',
    fontSize: 16
  },
  savedLabel: {
    color: '#D6B45A', fontSize: 11, marginTop: 8
  },
  recapSummary: {
    backgroundColor: '#1c1c1c',
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#444'
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center'
  },
  summaryLabel: {
    color: '#aaa',
    fontSize: 9,
    textAlign: 'center',
    marginBottom: 8
  },
  summaryValue: {
    color: '#D6B45A',
    fontSize: 20,
    fontWeight: 'bold'
  },
  recapCard: {
    backgroundColor: '#242424',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#333'
  },
  recapStudentRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  scoreBadge: {
    backgroundColor: '#3a3322',
    minWidth: 52,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center'
  },
  recapScore: {
    color: '#D6B45A',
    fontSize: 18,
    fontWeight: 'bold'
  },
  teacherOpenText: {
    color: '#D6B45A',
    fontWeight: 'bold',
    fontSize: 12,
    marginTop: 15
  }
});

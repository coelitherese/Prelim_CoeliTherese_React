import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function FormScreen({ navigation }) {
  const [student, setStudent] = useState({
    student_id: '',
    full_name: '',
    course: '',
    year_level: '',
    date_registered: new Date().toISOString().split('T')[0]
  });

  const handleChange = (field, value) => {
    setStudent({ ...student, [field]: value });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Record Form</Text>

      <TextInput placeholder="Student ID" style={styles.input}
        value={student.student_id}
        onChangeText={(val) => handleChange('student_id', val)} />

      <TextInput placeholder="Full Name" style={styles.input}
        value={student.full_name}
        onChangeText={(val) => handleChange('full_name', val)} />

      <TextInput placeholder="Course" style={styles.input}
        value={student.course}
        onChangeText={(val) => handleChange('course', val)} />

      <TextInput placeholder="Year Level" style={styles.input} keyboardType="numeric"
        value={student.year_level}
        onChangeText={(val) => handleChange('year_level', val)} />

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => navigation.navigate('Confirm', { student })}
      >
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#F7F7F7' },
  title: { fontSize: 22, marginBottom: 20, textAlign: 'center', fontWeight: 'bold', color: '#F08787' },
  input: { borderWidth: 1, borderColor: '#F08787', padding: 10, marginBottom: 15, borderRadius: 5, color: '#333' },
  label: { fontSize: 16, marginBottom: 10, color: '#F08787' },
  button: {
    backgroundColor: '#F08787',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    elevation: 3,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold', textTransform: 'uppercase' }
});
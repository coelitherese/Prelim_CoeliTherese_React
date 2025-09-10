import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Screen({ route, navigation }) {
  const { student } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Record Confirmation</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Student ID: <Text style={styles.value}>{student.student_id}</Text></Text>
        <Text style={styles.label}>Full Name: <Text style={styles.value}>{student.full_name}</Text></Text>
        <Text style={styles.label}>Course: <Text style={styles.value}>{student.course}</Text></Text>
        <Text style={styles.label}>Year Level: <Text style={styles.value}>{student.year_level}</Text></Text>
        <Text style={styles.label}>Date Registered: <Text style={styles.value}>{student.date_registered}</Text></Text>
      </View>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    justifyContent: 'center', 
    backgroundColor: '#F7F7F7' 
  },
  title: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    textAlign: 'center',
    color: '#F08787'
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderColor: '#F08787',
    borderWidth: 1,
    padding: 20,    
    borderRadius: 10,
    elevation: 3,
    marginBottom: 30
  },
  label: { 
    fontSize: 16, 
    marginBottom: 10, 
    color: '#555' 
  },
  value: { 
    fontWeight: 'bold', 
    color: '#000' 
  },
  button: {
    backgroundColor: '#F08787',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 3,
  },
  buttonText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold', 
    textTransform: 'uppercase' 
  }
});
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import Animated, { FadeInUp, Layout } from 'react-native-reanimated';

const MockStudents = [
  { id: '1', name: 'Alina' },
  { id: '2', name: 'John Doe' },
  { id: '3', name: 'Sarah Connor' },
];

export default function AttendanceScreen() {
  const [attendance, setAttendance] = useState<Record<string, string>>({});

  const toggleStatus = (id: string, status: string) => {
    setAttendance(prev => ({ ...prev, [id]: status }));
  };

  const renderStudent = ({ item, index }: any) => {
    const isPresent = attendance[item.id] === 'present';
    const isAbsent = attendance[item.id] === 'absent';

    return (
      <Animated.View entering={FadeInUp.delay(index * 100)} layout={Layout.springify()} style={styles.studentCard}>
        <Text style={styles.studentName}>{item.name}</Text>
        
        <View style={styles.actions}>
          <TouchableOpacity 
            onPress={() => toggleStatus(item.id, 'present')} 
            style={[styles.btn, isPresent ? styles.btnPresentActive : styles.btnInactive]}
          >
            <Text style={[styles.btnText, isPresent && styles.btnTextActive]}>Present</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={() => toggleStatus(item.id, 'absent')} 
            style={[styles.btn, isAbsent ? styles.btnAbsentActive : styles.btnInactive]}
          >
            <Text style={[styles.btnText, isAbsent && styles.btnTextActive]}>Absent</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mark Attendance - Batch GM</Text>
      <FlatList 
        data={MockStudents}
        keyExtractor={item => item.id}
        renderItem={renderStudent}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, color: '#2c3e50' },
  studentCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f9f9f9', padding: 15, borderRadius: 12, marginBottom: 10 },
  studentName: { fontSize: 16, fontWeight: '500', color: '#333' },
  actions: { flexDirection: 'row', gap: 10 },
  btn: { paddingVertical: 8, paddingHorizontal: 15, borderRadius: 8, borderWidth: 1 },
  btnInactive: { borderColor: '#bdc3c7', backgroundColor: 'transparent' },
  btnPresentActive: { borderColor: '#27ae60', backgroundColor: '#27ae60' },
  btnAbsentActive: { borderColor: '#e74c3c', backgroundColor: '#e74c3c' },
  btnText: { color: '#7f8c8d', fontWeight: '600' },
  btnTextActive: { color: '#fff' }
});

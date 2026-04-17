import React, { useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { database } from '../database/models';
import Batch from '../database/models/Batch';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';

interface BatchModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function BatchModal({ visible, onClose }: BatchModalProps) {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [schedule, setSchedule] = useState('Sat/Mon/Wed');

  const handleCreate = async () => {
    if (!name || !subject) return;

    await database.write(async () => {
      await database.get<Batch>('batches').create((batch) => {
        batch.name = name;
        batch.subject = subject;
        batch.isActive = true;
      });
    });

    setName('');
    setSubject('');
    onClose();
  };

  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <KeyboardAvoidingView 
        style={styles.overlay} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Animated.View 
          entering={FadeIn.duration(200)} 
          exiting={FadeOut.duration(200)} 
          style={StyleSheet.absoluteFill}
        >
          <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />
        </Animated.View>
        
        <Animated.View 
          entering={SlideInDown.springify().damping(15)} 
          exiting={SlideOutDown} 
          style={styles.modalContainer}
        >
          <Text style={styles.title}>Create New Batch</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Batch Name (e.g. Class 10)</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter batch name"
              placeholderTextColor="#9CA3AF"
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Subject</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter subject"
              placeholderTextColor="#9CA3AF"
              value={subject}
              onChangeText={setSubject}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Schedule</Text>
            <View style={styles.scheduleOptions}>
              <TouchableOpacity
                style={[styles.scheduleBtn, schedule === 'Sat/Mon/Wed' && styles.scheduleBtnActive]}
                onPress={() => setSchedule('Sat/Mon/Wed')}
                activeOpacity={0.7}
              >
                <Text style={[styles.scheduleText, schedule === 'Sat/Mon/Wed' && styles.scheduleTextActive]}>
                  Sat/Mon/Wed
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.scheduleBtn, schedule === 'Sun/Tue/Thu' && styles.scheduleBtnActive]}
                onPress={() => setSchedule('Sun/Tue/Thu')}
                activeOpacity={0.7}
              >
                <Text style={[styles.scheduleText, schedule === 'Sun/Tue/Thu' && styles.scheduleTextActive]}>
                  Sun/Tue/Thu
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.createBtn} onPress={handleCreate} activeOpacity={0.8}>
            <Text style={styles.createBtnText}>Add Batch</Text>
          </TouchableOpacity>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#111827',
    marginBottom: 24,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },
  scheduleOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  scheduleBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  scheduleBtnActive: {
    backgroundColor: '#EFF6FF',
    borderColor: '#3B82F6',
  },
  scheduleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#6B7280',
  },
  scheduleTextActive: {
    color: '#3B82F6',
  },
  createBtn: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  createBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { useSMS } from '../../hooks/useSMS';
import { database } from '../../database/models';
import Batch from '../../database/models/Batch';
import Student from '../../database/models/Student';
import Attendance from '../../database/models/Attendance';

export default function DashboardScreen() {
  const { sendSMSToStudents } = useSMS();
  const [activeBatchesCount, setActiveBatchesCount] = useState(0);
  const [totalStudents, setTotalStudents] = useState(0);

  useEffect(() => {
    const batchSub = database.collections.get<Batch>('batches').query().observe().subscribe(batches => {
      setActiveBatchesCount(batches.filter(b => b.isActive).length);
    });
    
    const studentSub = database.collections.get<Student>('students').query().observe().subscribe(students => {
      setTotalStudents(students.length);
    });

    return () => {
      batchSub.unsubscribe();
      studentSub.unsubscribe();
    };
  }, []);

  const handleSendSMS = () => {
    // Example wrapper to call the hook logic using a sample array of mock students.
    const mockStudents = [
      { phone: '+8801700000000', message: 'Divine Home: Weekly performance report. Your child is doing great!' }
    ];
    sendSMSToStudents(mockStudents);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.title}>Divine Home</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>DH</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.bentoGrid}>
          <View style={styles.bentoRow}>
            {/* Active Batches */}
            <View style={[styles.bentoCard, styles.bgBlue]}>
              <Ionicons name="layers" size={28} color="#FFFFFF" style={styles.cardIcon} />
              <View>
                <Text style={styles.bentoValue}>{activeBatchesCount}</Text>
                <Text style={styles.bentoLabel}>Active Batches</Text>
              </View>
            </View>
            
            {/* Total Students */}
            <View style={[styles.bentoCard, styles.bgPurple]}>
              <Ionicons name="people" size={28} color="#FFFFFF" style={styles.cardIcon} />
              <View>
                <Text style={styles.bentoValue}>{totalStudents}</Text>
                <Text style={styles.bentoLabel}>Total Students</Text>
              </View>
            </View>
          </View>

          <View style={styles.bentoRow}>
            {/* Today's Attendance (Mocked Data wrapper) */}
            <View style={[styles.bentoCard, styles.bgEmerald, { flex: 2 }]}>
              <Ionicons name="checkmark-circle" size={28} color="#FFFFFF" style={styles.cardIcon} />
              <View style={styles.flexRow}>
                <View>
                  <Text style={styles.bentoValue}>85%</Text>
                  <Text style={styles.bentoLabel}>Today's Attendance</Text>
                </View>
                <View style={styles.attendanceTrend}>
                  <Ionicons name="trending-up" size={16} color="#059669" />
                  <Text style={styles.trendText}>+5%</Text>
                </View>
              </View>
            </View>
          </View>
        </Animated.View>

        <Animated.Text entering={FadeInRight.delay(300)} style={styles.sectionTitle}>
          Quick Actions
        </Animated.Text>

        <Animated.View entering={FadeInDown.delay(400).springify()} style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionPrompt} onPress={handleSendSMS} activeOpacity={0.8}>
            <View style={styles.actionIconContainer}>
              <Ionicons name="paper-plane" size={24} color="#F59E0B" />
            </View>
            <View style={styles.actionTextContent}>
              <Text style={styles.actionTitle}>Send SMS Reports</Text>
              <Text style={styles.actionSubtitle}>Trigger Android SMS loop engine</Text>
            </View>
            <Ionicons name="arrow-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionPrompt} activeOpacity={0.8}>
            <View style={[styles.actionIconContainer, { backgroundColor: '#EEF2FF' }]}>
              <Ionicons name="calendar" size={24} color="#4F46E5" />
            </View>
            <View style={styles.actionTextContent}>
              <Text style={styles.actionTitle}>Mark Attendance</Text>
              <Text style={styles.actionSubtitle}>Start today's roll call</Text>
            </View>
            <Ionicons name="arrow-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </Animated.View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFDFD',
  },
  scrollContent: {
    padding: 24,
    paddingTop: Platform.OS === 'android' ? 40 : 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  greeting: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 4,
    fontWeight: '600',
  },
  title: {
    fontSize: 34,
    fontWeight: '900',
    color: '#111827',
    letterSpacing: -1,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#111827',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#111827',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 18,
  },
  bentoGrid: {
    gap: 16,
    marginBottom: 36,
  },
  bentoRow: {
    flexDirection: 'row',
    gap: 16,
  },
  bentoCard: {
    flex: 1,
    borderRadius: 28,
    padding: 24,
    justifyContent: 'space-between',
    minHeight: 160,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  bgBlue: { backgroundColor: '#3B82F6' },
  bgPurple: { backgroundColor: '#8B5CF6' },
  bgEmerald: { backgroundColor: '#10B981' },
  cardIcon: {
    marginBottom: 20,
    opacity: 0.9,
  },
  bentoValue: {
    fontSize: 36,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  bentoLabel: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: '600',
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  attendanceTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  trendText: {
    color: '#059669',
    fontWeight: '700',
    fontSize: 13,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#111827',
    marginBottom: 16,
  },
  actionsContainer: {
    gap: 16,
  },
  actionPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  actionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  actionTextContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
});
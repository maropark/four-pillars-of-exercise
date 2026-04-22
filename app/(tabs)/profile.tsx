import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Your fitness settings</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Basic Info</Text>
        <View style={styles.settingCard}>
          <Text style={styles.settingLabel}>Fitness Level</Text>
          <Text style={styles.settingValue}>Not set</Text>
        </View>
        <View style={styles.settingCard}>
          <Text style={styles.settingLabel}>Available Equipment</Text>
          <Text style={styles.settingValue}>Not configured</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Weekly Targets</Text>
        <View style={styles.settingCard}>
          <Text style={styles.settingLabel}>Strength</Text>
          <Text style={styles.settingValue}>3 sessions/week</Text>
        </View>
        <View style={styles.settingCard}>
          <Text style={styles.settingLabel}>Cardio</Text>
          <Text style={styles.settingValue}>2 sessions/week</Text>
        </View>
        <View style={styles.settingCard}>
          <Text style={styles.settingLabel}>Flexibility</Text>
          <Text style={styles.settingValue}>2 sessions/week</Text>
        </View>
        <View style={styles.settingCard}>
          <Text style={styles.settingLabel}>Rest</Text>
          <Text style={styles.settingValue}>1 session/week</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  settingCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginBottom: 8,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  settingValue: {
    fontSize: 14,
    color: '#666',
  },
});

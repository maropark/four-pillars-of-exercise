import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Today's Workout</Text>
        <Text style={styles.subtitle}>Monday, April 21</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>No Routine Planned</Text>
        <Text style={styles.cardDescription}>
          Create a routine in the Plan tab to get started.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Coverage Score</Text>
        <View style={styles.scoreCard}>
          <Text style={styles.scoreValue}>—</Text>
          <Text style={styles.scoreLabel}>Build a routine first</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Active Streak</Text>
        <View style={styles.streakCard}>
          <Text style={styles.streakCount}>0 days</Text>
          <Text style={styles.streakLabel}>Complete today's workout to start</Text>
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
  card: {
    margin: 16,
    padding: 16,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  section: {
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  scoreCard: {
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  scoreValue: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  scoreLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
  },
  streakCard: {
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  streakCount: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  streakLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
  },
});

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { useBuilderStore } from '../../src/stores/builderStore';

export default function PlanScreen() {
  const resetBuilder = useBuilderStore((state) => state.resetBuilder);

  const handleNewRoutine = () => {
    resetBuilder();
    // Navigation to builder happens via Link
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Build Routine</Text>
        <Text style={styles.subtitle}>Create a custom workout</Text>
      </View>

      <Link href="/builder" asChild>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.buttonText}>+ Create New Routine</Text>
        </TouchableOpacity>
      </Link>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Saved Routines</Text>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No saved routines yet</Text>
          <Text style={styles.emptySubtext}>Build and save a routine to see it here</Text>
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
  primaryButton: {
    margin: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  emptyState: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  emptySubtext: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});

import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useBuilderStore } from '../../src/stores/builderStore';
import { pillarDefinitions, bodyPartsForPillar } from '../../src/domain/pillarConfig';

export default function RoutineBuilderScreen() {
  const phase = useBuilderStore((state) => state.phase);
  const selectedPillarId = useBuilderStore((state) => state.selectedPillarId);
  const selectPillar = useBuilderStore((state) => state.selectPillar);
  const initPass1 = useBuilderStore((state) => state.initPass1);

  const handlePillarSelect = (pillarId: any) => {
    selectPillar(pillarId);
    const bodyParts = bodyPartsForPillar[pillarId];
    initPass1(bodyParts);
  };

  if (phase === 'pillar_select') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Choose a Pillar</Text>
        <View style={styles.pillarGrid}>
          {Object.values(pillarDefinitions).map((pillar) => (
            <View
              key={pillar.id}
              style={styles.pillarCard}
            >
              <Text
                style={styles.pillarName}
                onPress={() => handlePillarSelect(pillar.id)}
              >
                {pillar.name}
              </Text>
              <Text style={styles.pillarDescription}>{pillar.description}</Text>
            </View>
          ))}
        </View>
      </View>
    );
  }

  if (phase === 'body_part_pass') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Builder Phase: Body Parts</Text>
        <Text>Selected Pillar: {selectedPillarId}</Text>
        <Text style={styles.placeholder}>Body part card pass will render here</Text>
      </View>
    );
  }

  if (phase === 'movement_pass') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Builder Phase: Movements</Text>
        <Text>Selected Pillar: {selectedPillarId}</Text>
        <Text style={styles.placeholder}>Movement card pass will render here</Text>
      </View>
    );
  }

  if (phase === 'review') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Builder Phase: Review</Text>
        <Text style={styles.placeholder}>Review and save routine here</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text>Unknown builder phase: {phase}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  pillarGrid: {
    gap: 12,
  },
  pillarCard: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  pillarName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  pillarDescription: {
    fontSize: 14,
    color: '#666',
  },
  placeholder: {
    fontSize: 14,
    color: '#999',
    marginTop: 16,
    fontStyle: 'italic',
  },
});

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route }: Props) {
  const { item, leaderPoints } = route.params;
  const diff = Number(item.points) - leaderPoints;
  const diffText = diff === 0 ? 'Lider (0)' : `${diff}`;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{item.Constructor.name}</Text>
        <Text style={styles.subtitle}>2025 Takımlar Sıralaması: #{item.position}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Puan</Text>
          <Text style={styles.value}>{item.points}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Galibiyet</Text>
          <Text style={styles.value}>{item.wins}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Uyruk</Text>
          <Text style={styles.value}>{item.Constructor.nationality}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Lidere Puan Farkı</Text>
          <Text style={styles.value}>{diffText}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F7', padding: 16 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    elevation: 2,
  },
  title: { fontSize: 24, fontWeight: '800', color: '#15151E' },
  subtitle: { fontSize: 14, color: '#E10600', fontWeight: '600', marginTop: 4, marginBottom: 16 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  label: { fontSize: 15, color: '#666' },
  value: { fontSize: 15, fontWeight: '700', color: '#15151E' },
});
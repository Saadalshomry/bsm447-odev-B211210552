import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';
import { isTeamSaved, toggleSavedTeam } from '../storage/savedTeamsStorage';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

function getMedalBadge(position: string) {
  if (position === '1') return { label: '1. Sıra · Altın', bg: '#D4AF37', text: '#1A1A1A' };
  if (position === '2') return { label: '2. Sıra · Gümüş', bg: '#C0C0C0', text: '#1A1A1A' };
  if (position === '3') return { label: '3. Sıra · Bronz', bg: '#CD7F32', text: '#FFFFFF' };
  return null;
}

export default function DetailScreen({ route }: Props) {
  const { item, leaderPoints } = route.params;
  const [saved, setSaved] = useState(false);
  const [checking, setChecking] = useState(true);

  const constructorId = item.Constructor.constructorId;
  const diff = Number(item.points) - leaderPoints;
  const diffText = diff === 0 ? 'Lider (0)' : `${diff}`;
  const badge = getMedalBadge(item.position);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const result = await isTeamSaved(constructorId);
        setSaved(result);
      } finally {
        setChecking(false);
      }
    };

    checkStatus();
  }, [constructorId]);

  const handleToggleSave = async () => {
    const nextState = await toggleSavedTeam({ item, leaderPoints });
    setSaved(nextState);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <View style={styles.accentBar} />

        <View style={styles.headerRow}>
          <Text style={styles.title}>{item.Constructor.name}</Text>
          {badge && (
            <View style={[styles.badge, { backgroundColor: badge.bg }]}>
              <Text style={[styles.badgeText, { color: badge.text }]}>
                {badge.label}
              </Text>
            </View>
          )}
        </View>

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

        <TouchableOpacity
          style={[styles.saveButton, saved && styles.savedButton]}
          onPress={handleToggleSave}
          disabled={checking}
        >
          {checking ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <>
              <Ionicons
                name={saved ? 'bookmark' : 'bookmark-outline'}
                size={20}
                color="#FFFFFF"
              />
              <Text style={styles.saveButtonText}>
                {saved ? 'Kaydedilenlerden Çıkar' : 'Kaydet'}
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F7' },
  content: { padding: 16 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  accentBar: {
    height: 4,
    backgroundColor: '#E10600',
    marginHorizontal: -18,
    marginTop: -18,
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  title: { fontSize: 24, fontWeight: '800', color: '#15151E' },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  subtitle: {
    fontSize: 14,
    color: '#E10600',
    fontWeight: '600',
    marginTop: 6,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  label: { fontSize: 15, color: '#666' },
  value: { fontSize: 15, fontWeight: '700', color: '#15151E' },
  saveButton: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#E10600',
    paddingVertical: 13,
    borderRadius: 10,
  },
  savedButton: {
    backgroundColor: '#15151E',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList, SavedTeam } from '../types';
import { getSavedTeams, removeTeam } from '../storage/savedTeamsStorage';

function getMedalBadge(position: string) {
  if (position === '1') return { label: 'Altın', bg: '#D4AF37', text: '#1A1A1A' };
  if (position === '2') return { label: 'Gümüş', bg: '#C0C0C0', text: '#1A1A1A' };
  if (position === '3') return { label: 'Bronz', bg: '#CD7F32', text: '#FFFFFF' };
  return null;
}

export default function SavedScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [savedTeams, setSavedTeams] = useState<SavedTeam[]>([]);
  const [loading, setLoading] = useState(true);

  const loadSavedTeams = useCallback(async () => {
    try {
      const data = await getSavedTeams();
      setSavedTeams(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadSavedTeams();
    }, [loadSavedTeams])
  );

  const handleRemove = async (constructorId: string) => {
    const updated = await removeTeam(constructorId);
    setSavedTeams(updated);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#E10600" />
        <Text style={styles.emptySubtext}>Kaydedilen takımlar yükleniyor...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={savedTeams}
        keyExtractor={(entry) => entry.item.Constructor.constructorId}
        contentContainerStyle={
          savedTeams.length === 0 ? styles.emptyListContainer : styles.listContent
        }
        ListEmptyComponent={
          <View style={styles.center}>
            <Ionicons name="bookmark-outline" size={48} color="#999" />
            <Text style={styles.emptyTitle}>Henüz kayıt yok</Text>
            <Text style={styles.emptySubtext}>
              Liste sekmesinden bir takım seçip Detay ekranında kaydedebilirsiniz.
            </Text>
          </View>
        }
        renderItem={({ item: entry }) => {
          const { item, leaderPoints } = entry;
          const diff = Number(item.points) - leaderPoints;
          const diffText = diff === 0 ? 'Lider' : `${diff} puan`;
          const badge = getMedalBadge(item.position);

          return (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('Detail', { item, leaderPoints })}
            >
              <View style={styles.rankBox}>
                <Text style={styles.rankText}>{item.position}</Text>
              </View>

              <View style={styles.middle}>
                <View style={styles.nameRow}>
                  <Text style={styles.teamName}>{item.Constructor.name}</Text>
                  {badge && (
                    <View style={[styles.badge, { backgroundColor: badge.bg }]}>
                      <Text style={[styles.badgeText, { color: badge.text }]}>
                        {badge.label}
                      </Text>
                    </View>
                  )}
                </View>
                <Text style={styles.diffText}>
                  {item.points} puan · Lidere fark: {diffText}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => handleRemove(item.Constructor.constructorId)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons name="trash-outline" size={20} color="#E10600" />
              </TouchableOpacity>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F7' },
  listContent: { padding: 12, gap: 10 },
  emptyListContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  emptyTitle: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: '700',
    color: '#15151E',
  },
  emptySubtext: {
    marginTop: 6,
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  rankBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#15151E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
  middle: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  teamName: { fontSize: 16, fontWeight: '700', color: '#15151E' },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  diffText: { marginTop: 4, fontSize: 13, color: '#666' },
  removeButton: {
    padding: 8,
    marginLeft: 8,
  },
});
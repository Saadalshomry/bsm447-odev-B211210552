import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ConstructorStanding, RootStackParamList } from '../types';

const API_URL = 'https://api.jolpi.ca/ergast/f1/2025/constructorstandings/';

function getMedalBadge(position: string) {
  if (position === '1') return { label: 'Altın', bg: '#D4AF37', text: '#1A1A1A' };
  if (position === '2') return { label: 'Gümüş', bg: '#C0C0C0', text: '#1A1A1A' };
  if (position === '3') return { label: 'Bronz', bg: '#CD7F32', text: '#FFFFFF' };
  return null;
}

export default function ListScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [standings, setStandings] = useState<ConstructorStanding[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStandings = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`API hatası: ${response.status}`);
        }
        const json = await response.json();
        const list: ConstructorStanding[] =
          json?.MRData?.StandingsTable?.StandingsLists?.[0]?.ConstructorStandings ?? [];
        setStandings(list);
      } catch {
        setError('Veriler yüklenemedi. İnternet bağlantınızı kontrol edin.');
      } finally {
        setLoading(false);
      }
    };

    fetchStandings();
  }, []);

  const leaderPoints = standings.length > 0 ? Number(standings[0].points) : 0;

  const filteredStandings = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    if (!normalized) return standings;

    return standings.filter((item) => {
      const teamName = item.Constructor.name.toLowerCase();
      const nationality = item.Constructor.nationality.toLowerCase();
      return teamName.includes(normalized) || nationality.includes(normalized);
    });
  }, [standings, searchQuery]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#E10600" />
        <Text style={styles.infoText}>2025 F1 takımları yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Takım veya uyruk ara (ör. Ferrari, British)..."
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
        />
      </View>

      <FlatList
        data={filteredStandings}
        keyExtractor={(item) => item.Constructor.constructorId}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>Aramanızla eşleşen takım bulunamadı.</Text>
          </View>
        }
        renderItem={({ item }) => {
          const teamPoints = Number(item.points);
          const diff = teamPoints - leaderPoints;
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
                <Text style={styles.diffText}>Lidere fark: {diffText}</Text>
              </View>

              <View style={styles.pointsBox}>
                <Text style={styles.pointsText}>{item.points}</Text>
                <Text style={styles.pointsLabel}>PUAN</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F7' },
  searchContainer: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 6,
    backgroundColor: '#F5F5F7',
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#15151E',
    borderWidth: 1,
    borderColor: '#E0E0E5',
  },
  listContent: { padding: 12, gap: 10 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  infoText: { marginTop: 10, color: '#555', fontSize: 15 },
  errorText: { color: '#C62828', fontSize: 15, textAlign: 'center' },
  emptyBox: { paddingVertical: 40, alignItems: 'center' },
  emptyText: { fontSize: 15, color: '#666' },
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
  pointsBox: { alignItems: 'flex-end', marginLeft: 8 },
  pointsText: { fontSize: 18, fontWeight: '800', color: '#E10600' },
  pointsLabel: { fontSize: 10, fontWeight: '600', color: '#888' },
});
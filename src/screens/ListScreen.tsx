import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ConstructorStanding, RootStackParamList } from '../types';
import {
  clearRecentSearches,
  getRecentSearches,
  saveRecentSearch,
} from '../storage/recentSearchesStorage';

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
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStandings = useCallback(async () => {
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
  }, []);

  useEffect(() => {
    fetchStandings();
  }, [fetchStandings]);

  useEffect(() => {
    const loadRecentSearches = async () => {
      const stored = await getRecentSearches();
      setRecentSearches(stored);
    };
    loadRecentSearches();
  }, []);

  const addRecentSearch = async (term: string) => {
    const cleaned = term.trim();
    if (!cleaned) return;
    const updated = await saveRecentSearch(cleaned);
    setRecentSearches(updated);
  };

  const handleSearchSubmit = async () => {
    await addRecentSearch(searchQuery);
    Keyboard.dismiss();
  };

  const handleChipPress = async (term: string) => {
    setSearchQuery(term);
    await addRecentSearch(term);
    Keyboard.dismiss();
  };

  const handleClearRecentSearches = async () => {
    await clearRecentSearches();
    setRecentSearches([]);
  };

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
        <TouchableOpacity style={styles.retryButton} onPress={fetchStandings}>
          <Text style={styles.retryButtonText}>Tekrar Dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchSection}>
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Takım veya uyruk ara (ör. Ferrari, British)..."
            placeholderTextColor="#888"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearchSubmit}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />
          <TouchableOpacity style={styles.searchButton} onPress={handleSearchSubmit}>
            <Text style={styles.searchButtonText}>Ara</Text>
          </TouchableOpacity>
        </View>

        {recentSearches.length > 0 && (
          <View style={styles.chipsWrapper}>
            <View style={styles.chipsHeader}>
              <Text style={styles.chipsLabel}>Son Aramalar:</Text>
              <TouchableOpacity onPress={handleClearRecentSearches}>
                <Text style={styles.clearText}>Temizle</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={styles.chipsContainer}
            >
              {recentSearches.map((term) => (
                <TouchableOpacity
                  key={term}
                  style={styles.chip}
                  onPress={() => handleChipPress(term)}
                >
                  <Text style={styles.chipText}>{term}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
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
              onPress={() => {
                if (searchQuery.trim()) {
                  addRecentSearch(searchQuery);
                }
                navigation.navigate('Detail', { item, leaderPoints });
              }}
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
  searchSection: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 6,
    backgroundColor: '#F5F5F7',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#15151E',
    borderWidth: 1,
    borderColor: '#E0E0E5',
  },
  searchButton: {
    backgroundColor: '#E10600',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 10,
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  chipsWrapper: {
    marginTop: 10,
  },
  chipsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  chipsLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  clearText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#E10600',
  },
  chipsContainer: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 2,
  },
  chip: {
    backgroundColor: '#15151E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  chipText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  listContent: { padding: 12, gap: 10 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  infoText: { marginTop: 10, color: '#555', fontSize: 15 },
  errorText: { color: '#C62828', fontSize: 15, textAlign: 'center', marginBottom: 14 },
  retryButton: {
    backgroundColor: '#E10600',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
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
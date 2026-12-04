import AsyncStorage from '@react-native-async-storage/async-storage';
import { SavedTeam } from '../types';

const SAVED_TEAMS_KEY = '@bsm447_saved_teams';

export async function getSavedTeams(): Promise<SavedTeam[]> {
  try {
    const raw = await AsyncStorage.getItem(SAVED_TEAMS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function isTeamSaved(constructorId: string): Promise<boolean> {
  const saved = await getSavedTeams();
  return saved.some((entry) => entry.item.Constructor.constructorId === constructorId);
}

export async function saveTeam(entry: SavedTeam): Promise<SavedTeam[]> {
  const current = await getSavedTeams();
  const exists = current.some(
    (s) => s.item.Constructor.constructorId === entry.item.Constructor.constructorId
  );
  if (exists) return current;

  const updated = [entry, ...current];
  await AsyncStorage.setItem(SAVED_TEAMS_KEY, JSON.stringify(updated));
  return updated;
}

export async function removeTeam(constructorId: string): Promise<SavedTeam[]> {
  const current = await getSavedTeams();
  const updated = current.filter(
    (s) => s.item.Constructor.constructorId !== constructorId
  );
  await AsyncStorage.setItem(SAVED_TEAMS_KEY, JSON.stringify(updated));
  return updated;
}

export async function toggleSavedTeam(entry: SavedTeam): Promise<boolean> {
  const constructorId = entry.item.Constructor.constructorId;
  const alreadySaved = await isTeamSaved(constructorId);

  if (alreadySaved) {
    await removeTeam(constructorId);
    return false;
  }

  await saveTeam(entry);
  return true;
}
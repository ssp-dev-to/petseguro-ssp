import AsyncStorage from '@react-native-async-storage/async-storage';

// Substitui o window.localStorage usado no protótipo.

export const STORAGE_KEYS = {
  hideIntroduction: 'pet-seguro-hide-introduction',
  pinnedAnimals: 'pet-seguro-pinned-animals',
} as const;

export async function getItem(key: string): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(key);
  } catch {
    return null;
  }
}

export async function setItem(key: string, value: string): Promise<void> {
  try {
    await AsyncStorage.setItem(key, value);
  } catch {
    // Persistência é apenas conveniência; falhas não bloqueiam o fluxo.
  }
}

export async function getJSON<T>(key: string, fallback: T): Promise<T> {
  const raw = await getItem(key);
  if (raw == null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function setJSON(key: string, value: unknown): Promise<void> {
  return setItem(key, JSON.stringify(value));
}

import { useEffect, useState } from 'react';
import { getJSON, setJSON, STORAGE_KEYS } from '../lib/storage';

// Animais fixados: persistidos no aparelho e compartilhados entre Home e lista.

let pinned = new Set<string>();
let loaded = false;
const listeners = new Set<(ids: Set<string>) => void>();

function emit() {
  listeners.forEach(l => l(pinned));
}

async function ensureLoaded() {
  if (loaded) return;
  loaded = true;
  pinned = new Set(await getJSON<string[]>(STORAGE_KEYS.pinnedAnimals, []));
  emit();
}

export function togglePinnedAnimal(id: string) {
  const next = new Set(pinned);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  pinned = next;
  setJSON(STORAGE_KEYS.pinnedAnimals, [...next]);
  emit();
}

export function usePinnedAnimals(): [Set<string>, (id: string) => void] {
  const [ids, setIds] = useState(pinned);
  useEffect(() => {
    listeners.add(setIds);
    ensureLoaded();
    setIds(pinned);
    return () => {
      listeners.delete(setIds);
    };
  }, []);
  return [ids, togglePinnedAnimal];
}

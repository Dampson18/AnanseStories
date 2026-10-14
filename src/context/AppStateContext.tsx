import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ReadingProgress } from '../types/story';
import { STORAGE_KEYS } from '../storage/keys';

type AppStateValue = {
  favorites: string[];
  progress: ReadingProgress;
  toggleFavorite: (id: string) => void;
  savePage: (storyId: string, pageNumber: number) => void;
};

const AppStateContext = createContext<AppStateValue | null>(null);

function parseStringArray(value: string | null): string[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) && parsed.every((item) => typeof item === 'string') ? parsed : [];
  } catch {
    return [];
  }
}

function parseProgress(value: string | null): ReadingProgress {
  if (!value) return {};
  try {
    const parsed: unknown = JSON.parse(value);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed).filter((entry): entry is [string, number] => typeof entry[1] === 'number'));
  } catch {
    return {};
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [progress, setProgress] = useState<ReadingProgress>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      AsyncStorage.getItem(STORAGE_KEYS.favorites),
      AsyncStorage.getItem(STORAGE_KEYS.readingProgress),
    ]).then(([favoriteValue, progressValue]) => {
      if (!mounted) return;
      setFavorites(parseStringArray(favoriteValue));
      setProgress(parseProgress(progressValue));
    }).catch(() => undefined).finally(() => {
      if (mounted) setLoaded(true);
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (loaded) void AsyncStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites)).catch(() => undefined);
  }, [favorites, loaded]);

  useEffect(() => {
    if (loaded) void AsyncStorage.setItem(STORAGE_KEYS.readingProgress, JSON.stringify(progress)).catch(() => undefined);
  }, [loaded, progress]);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((current) => {
      return current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    });
  }, []);

  const savePage = useCallback((storyId: string, pageNumber: number) => {
    setProgress((current) => {
      return { ...current, [storyId]: pageNumber };
    });
  }, []);

  const value = useMemo(() => ({ favorites, progress, toggleFavorite, savePage }), [favorites, progress, toggleFavorite, savePage]);
  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateValue {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState must be used within AppStateProvider');
  return context;
}

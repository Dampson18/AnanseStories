import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ReadingProgress } from '../types/story';
import { STORAGE_KEYS } from '../storage/keys';

type AppStateValue = {
  favorites: string[];
  progress: ReadingProgress;
  profile: ReaderProfile | null;
  signIn: (displayName: string) => Promise<void>;
  signOut: () => Promise<void>;
  toggleFavorite: (id: string) => void;
  savePage: (storyId: string, pageNumber: number) => void;
};

export type ReaderProfile = { displayName: string };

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
  const [profile, setProfile] = useState<ReaderProfile | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      AsyncStorage.getItem(STORAGE_KEYS.favorites),
      AsyncStorage.getItem(STORAGE_KEYS.readerProfile),
      AsyncStorage.getItem(STORAGE_KEYS.readingProgress),
    ]).then(([favoriteValue, profileValue, progressValue]) => {
      if (!mounted) return;
      let savedProfile: ReaderProfile | null = null;
      try {
        const parsed: unknown = profileValue ? JSON.parse(profileValue) : null;
        if (parsed && typeof parsed === 'object' && 'displayName' in parsed && typeof parsed.displayName === 'string') {
          savedProfile = { displayName: parsed.displayName };
        }
      } catch {
        savedProfile = null;
      }
      setFavorites(parseStringArray(favoriteValue));
      setProfile(savedProfile);
      setProgress(savedProfile ? parseProgress(progressValue) : {});
    }).catch(() => undefined).finally(() => {
      if (mounted) setLoaded(true);
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (loaded) void AsyncStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites)).catch(() => undefined);
  }, [favorites, loaded]);

  useEffect(() => {
    if (!loaded) return;
    if (profile) {
      void AsyncStorage.setItem(STORAGE_KEYS.readingProgress, JSON.stringify(progress)).catch(() => undefined);
    } else {
      void AsyncStorage.removeItem(STORAGE_KEYS.readingProgress).catch(() => undefined);
    }
  }, [loaded, profile, progress]);

  const signIn = useCallback(async (displayName: string) => {
    const nextProfile = { displayName };
    await AsyncStorage.setItem(STORAGE_KEYS.readerProfile, JSON.stringify(nextProfile)).catch(() => undefined);
    setProfile(nextProfile);
  }, []);

  const signOut = useCallback(async () => {
    setProfile(null);
    setProgress({});
    await Promise.all([
      AsyncStorage.removeItem(STORAGE_KEYS.readerProfile),
      AsyncStorage.removeItem(STORAGE_KEYS.readingProgress),
    ]).catch(() => undefined);
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((current) => {
      return current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    });
  }, []);

  const savePage = useCallback((storyId: string, pageNumber: number) => {
    if (!profile) return;
    setProgress((current) => {
      return { ...current, [storyId]: pageNumber };
    });
  }, [profile]);

  const value = useMemo(() => ({ favorites, progress, profile, signIn, signOut, toggleFavorite, savePage }), [favorites, progress, profile, signIn, signOut, toggleFavorite, savePage]);
  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateValue {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState must be used within AppStateProvider');
  return context;
}

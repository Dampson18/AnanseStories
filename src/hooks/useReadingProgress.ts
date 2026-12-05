import { useAppState } from '../context/AppStateContext';

export function useReadingProgress() {
  const { progress, savePage, profile, signIn, signOut } = useAppState();
  return { progress, savePage, profile, isSignedIn: Boolean(profile), signIn, signOut };
}

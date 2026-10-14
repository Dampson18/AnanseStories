import { useAppState } from '../context/AppStateContext';

export function useReadingProgress() {
  const { progress, savePage } = useAppState();
  return { progress, savePage };
}

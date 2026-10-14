import { useAppState } from '../context/AppStateContext';

export function useFavorites() {
  const { favorites, toggleFavorite } = useAppState();
  return { favorites, isFavorite: (id: string) => favorites.includes(id), toggleFavorite };
}

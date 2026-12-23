import { useMemo } from 'react'
import { useFavoritesStore } from '@/stores/favorites'

export function useFavorites() {
  const { favorites, toggleFavorite } = useFavoritesStore()
  // 목록의 항목마다 찜 여부를 확인하므로, 매번 배열을 훑지 않도록 Set으로 바꿔 둔다.
  const favoriteIsbns = useMemo(() => new Set(favorites.map(({ isbn }) => isbn)), [favorites])

  return { favorites, favoriteIsbns, toggleFavorite }
}

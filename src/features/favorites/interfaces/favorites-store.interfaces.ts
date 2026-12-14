import type { FavoriteTeacher } from "../types/favorite-teacher.types";

export interface FavoritesStoreState {
  favorites: FavoriteTeacher[];

  addFavorite: (teacher: FavoriteTeacher) => void;
  removeFavorite: (teacherId: string) => void;
  toggleFavorite: (teacher: FavoriteTeacher) => void;
  isFavorite: (teacherId: string) => boolean;
  clearFavorites: () => void;
}
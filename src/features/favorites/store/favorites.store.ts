import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { FavoritesStoreState } from "../interfaces/favorites-store.interfaces";

const useFavoritesStore = create<FavoritesStoreState>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (teacher) => {
        const exists = get().favorites.some((item) => item.id === teacher.id);

        if (exists) return;

        set((state) => ({
          favorites: [...state.favorites, teacher],
        }));
      },

      removeFavorite: (teacherId) => {
        set((state) => ({
          favorites: state.favorites.filter(
            (teacher) => teacher.id !== teacherId,
          ),
        }));
      },

      toggleFavorite: (teacher) => {
        const exists = get().favorites.some((item) => item.id === teacher.id);

        if (exists) {
          get().removeFavorite(teacher.id);
          return;
        }

        get().addFavorite(teacher);
      },

      isFavorite: (teacherId) =>
        get().favorites.some((teacher) => teacher.id === teacherId),

      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: "baladsho-favorites-storage",
    },
  ),
);

export default useFavoritesStore;

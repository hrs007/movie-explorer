import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface WatchlistItem {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path?: string | null;
  vote_average?: number;
  release_date?: string;
  isMovie: boolean;
  addedAt: number;
}

interface WatchlistState {
  items: WatchlistItem[];
  addItem: (item: Omit<WatchlistItem, "addedAt">) => void;
  removeItem: (id: number, isMovie: boolean) => void;
  isBookmarked: (id: number, isMovie: boolean) => boolean;
  toggleItem: (item: Omit<WatchlistItem, "addedAt">) => void;
  clearWatchlist: () => void;
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        set((state) => {
          const exists = state.items.some(
            (i) => i.id === item.id && i.isMovie === item.isMovie
          );
          if (exists) return state;
          return {
            items: [
              { ...item, addedAt: Date.now() },
              ...state.items,
            ],
          };
        });
      },
      removeItem: (id, isMovie) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.id === id && i.isMovie === isMovie)
          ),
        }));
      },
      isBookmarked: (id, isMovie) => {
        return get().items.some(
          (i) => i.id === id && i.isMovie === isMovie
        );
      },
      toggleItem: (item) => {
        const { isBookmarked, addItem, removeItem } = get();
        if (isBookmarked(item.id, item.isMovie)) {
          removeItem(item.id, item.isMovie);
        } else {
          addItem(item);
        }
      },
      clearWatchlist: () => set({ items: [] }),
    }),
    {
      name: "movie-explorer-watchlist",
    }
  )
);

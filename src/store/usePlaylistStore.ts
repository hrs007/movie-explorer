import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { WatchlistItem } from "./useWatchlistStore";

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  color: string; // gradient color tag
  createdAt: number;
  items: WatchlistItem[];
}

interface PlaylistState {
  playlists: Playlist[];
  createPlaylist: (name: string, description?: string, color?: string) => string;
  deletePlaylist: (id: string) => void;
  addItemToPlaylist: (playlistId: string, item: Omit<WatchlistItem, "addedAt">) => boolean;
  removeItemFromPlaylist: (playlistId: string, itemId: number, isMovie: boolean) => void;
  isInPlaylist: (playlistId: string, itemId: number, isMovie: boolean) => boolean;
}

const DEFAULT_COLORS = [
  "from-rose-600 to-amber-500",
  "from-purple-600 to-indigo-500",
  "from-emerald-500 to-teal-600",
  "from-sky-500 to-blue-600",
  "from-amber-500 to-orange-600",
];

export const usePlaylistStore = create<PlaylistState>()(
  persist(
    (set, get) => ({
      playlists: [
        {
          id: "default-favorites",
          name: "Top Favorites",
          description: "My absolute all-time favorite movies and series",
          color: DEFAULT_COLORS[0],
          createdAt: Date.now(),
          items: [],
        },
        {
          id: "default-weekend",
          name: "Weekend Binge",
          description: "Must-watch shows for Saturday and Sunday",
          color: DEFAULT_COLORS[1],
          createdAt: Date.now() - 1000,
          items: [],
        },
      ],

      createPlaylist: (name, description, color) => {
        const id = "pl-" + Math.random().toString(36).substring(2, 9);
        const selectedColor =
          color || DEFAULT_COLORS[Math.floor(Math.random() * DEFAULT_COLORS.length)];
        const newPlaylist: Playlist = {
          id,
          name,
          description,
          color: selectedColor,
          createdAt: Date.now(),
          items: [],
        };

        set((state) => ({
          playlists: [newPlaylist, ...state.playlists],
        }));

        return id;
      },

      deletePlaylist: (id) => {
        set((state) => ({
          playlists: state.playlists.filter((p) => p.id !== id),
        }));
      },

      addItemToPlaylist: (playlistId, item) => {
        const { playlists } = get();
        const playlist = playlists.find((p) => p.id === playlistId);
        if (!playlist) return false;

        const exists = playlist.items.some(
          (i) => i.id === item.id && i.isMovie === item.isMovie
        );
        if (exists) return false;

        set((state) => ({
          playlists: state.playlists.map((p) =>
            p.id === playlistId
              ? {
                  ...p,
                  items: [{ ...item, addedAt: Date.now() }, ...p.items],
                }
              : p
          ),
        }));

        return true;
      },

      removeItemFromPlaylist: (playlistId, itemId, isMovie) => {
        set((state) => ({
          playlists: state.playlists.map((p) =>
            p.id === playlistId
              ? {
                  ...p,
                  items: p.items.filter(
                    (i) => !(i.id === itemId && i.isMovie === isMovie)
                  ),
                }
              : p
          ),
        }));
      },

      isInPlaylist: (playlistId, itemId, isMovie) => {
        const playlist = get().playlists.find((p) => p.id === playlistId);
        if (!playlist) return false;
        return playlist.items.some(
          (i) => i.id === itemId && i.isMovie === isMovie
        );
      },
    }),
    {
      name: "movie-explorer-playlists",
    }
  )
);

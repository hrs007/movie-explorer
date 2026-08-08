import { useState } from "react";
import { XIcon, ListPlusIcon, PlusIcon, CheckIcon } from "lucide-react";
import { usePlaylistStore } from "../store/usePlaylistStore";
import { useToastStore } from "../store/useToastStore";
import type { WatchlistItem } from "../store/useWatchlistStore";

interface AddToPlaylistModalProps {
  item: Omit<WatchlistItem, "addedAt"> | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function AddToPlaylistModal({
  item,
  isOpen,
  onClose,
}: AddToPlaylistModalProps) {
  const { playlists, createPlaylist, addItemToPlaylist, isInPlaylist } =
    usePlaylistStore();
  const { addToast } = useToastStore();

  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [newPlaylistDesc, setNewPlaylistDesc] = useState("");

  if (!isOpen || !item) return null;

  const handleAddToPlaylist = (playlistId: string, playlistName: string) => {
    const success = addItemToPlaylist(playlistId, item);
    if (success) {
      addToast({
        title: "Added to Playlist!",
        description: `Saved "${item.title}" into ${playlistName}.`,
        type: "success",
      });
    } else {
      addToast({
        title: "Already in Playlist",
        description: `"${item.title}" is already in ${playlistName}.`,
        type: "info",
      });
    }
  };

  const handleCreateNewPlaylist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;

    const playlistId = createPlaylist(
      newPlaylistName.trim(),
      newPlaylistDesc.trim()
    );
    addItemToPlaylist(playlistId, item);

    addToast({
      title: "Playlist Created!",
      description: `Created playlist "${newPlaylistName}" and saved "${item.title}".`,
      type: "success",
    });

    setNewPlaylistName("");
    setNewPlaylistDesc("");
    setIsCreatingNew(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
        >
          <XIcon className="w-5 h-5" />
        </button>

        <div className="space-y-1 text-center">
          <div className="w-10 h-10 rounded-2xl bg-sky-600/20 text-sky-400 flex items-center justify-center mx-auto">
            <ListPlusIcon className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Save to Playlist</h3>
          <p className="text-xs text-slate-400">
            Add <span className="font-bold text-white">"{item.title}"</span> to your custom collection.
          </p>
        </div>

        {/* Existing Playlists */}
        <div className="space-y-2 max-h-56 overflow-y-auto">
          {playlists.map((pl) => {
            const added = isInPlaylist(pl.id, item.id, item.isMovie);
            return (
              <div
                key={pl.id}
                onClick={() => handleAddToPlaylist(pl.id, pl.name)}
                className="flex items-center justify-between p-3 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-sky-500/50 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${pl.color} flex items-center justify-center text-white text-xs font-bold shadow-sm`}
                  >
                    {pl.name[0]?.toUpperCase()}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white group-hover:text-sky-400 transition-colors">
                      {pl.name}
                    </h5>
                    <span className="text-[10px] text-slate-500">
                      {pl.items.length} items
                    </span>
                  </div>
                </div>

                {added ? (
                  <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/60">
                    <CheckIcon className="w-3 h-3" /> Saved
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-sky-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    + Add
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Create New Playlist Form Toggle */}
        {isCreatingNew ? (
          <form
            onSubmit={handleCreateNewPlaylist}
            className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 animate-in fade-in duration-200"
          >
            <h4 className="text-xs font-bold text-white">New Playlist Details</h4>
            <input
              type="text"
              required
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              placeholder="Playlist name (e.g. Marvel Marathon)"
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
            <input
              type="text"
              value={newPlaylistDesc}
              onChange={(e) => setNewPlaylistDesc(e.target.value)}
              placeholder="Optional description"
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="flex-1 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                Create & Save
              </button>
              <button
                type="button"
                onClick={() => setIsCreatingNew(false)}
                className="px-3 py-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white text-xs cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setIsCreatingNew(true)}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-slate-950 hover:bg-slate-800 text-sky-400 border border-slate-800 text-xs font-bold transition-all cursor-pointer"
          >
            <PlusIcon className="w-4 h-4" /> Create New Playlist
          </button>
        )}
      </div>
    </div>
  );
}

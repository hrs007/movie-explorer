import { useState } from "react";
import { useNavigate } from "react-router";
import { ListPlusIcon, PlusIcon, Trash2Icon, FilmIcon, ChevronRightIcon } from "lucide-react";
import { usePlaylistStore } from "../store/usePlaylistStore";
import { useToastStore } from "../store/useToastStore";
import MovieCard from "../components/MovieCard";

export default function PlaylistsPage() {
  const navigate = useNavigate();
  const { playlists, createPlaylist, deletePlaylist, removeItemFromPlaylist } =
    usePlaylistStore();
  const { addToast } = useToastStore();

  const [activePlaylistId, setActivePlaylistId] = useState<string>(
    playlists[0]?.id || ""
  );
  const [isCreating, setIsCreating] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const activePlaylist = playlists.find((p) => p.id === activePlaylistId) || playlists[0];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const id = createPlaylist(name.trim(), description.trim());
    setActivePlaylistId(id);

    addToast({
      title: "Playlist Created!",
      description: `Created playlist "${name}".`,
      type: "success",
    });

    setName("");
    setDescription("");
    setIsCreating(false);
  };

  const handleDelete = (id: string, playlistName: string) => {
    if (window.confirm(`Are you sure you want to delete "${playlistName}"?`)) {
      deletePlaylist(id);
      addToast({
        title: "Playlist Deleted",
        type: "info",
      });
      if (activePlaylistId === id) {
        setActivePlaylistId(playlists.filter((p) => p.id !== id)[0]?.id || "");
      }
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
              <ListPlusIcon className="w-5 h-5" />
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              My Playlists & Collections
            </h1>
          </div>
          <p className="text-sm text-slate-400">
            Create and organize custom themed lists of movies and TV shows
          </p>
        </div>

        <button
          onClick={() => setIsCreating((prev) => !prev)}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-lg shadow-sky-600/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <PlusIcon className="w-4 h-4" /> {isCreating ? "Cancel" : "New Playlist"}
        </button>
      </div>

      {/* New Playlist Form */}
      {isCreating && (
        <form
          onSubmit={handleCreate}
          className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 max-w-lg shadow-xl animate-in fade-in duration-200"
        >
          <h3 className="text-sm font-bold text-white">Create Custom Playlist</h3>
          <div className="space-y-3">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Playlist name (e.g. Sci-Fi Masterpieces)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional description or theme notes"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            Create Playlist
          </button>
        </form>
      )}

      {/* Playlists Tabs & Items Display */}
      {playlists.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Playlist Tabs */}
          <div className="space-y-2 lg:col-span-1">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2">
              Your Playlists ({playlists.length})
            </h4>
            <div className="space-y-2">
              {playlists.map((pl) => (
                <div
                  key={pl.id}
                  onClick={() => setActivePlaylistId(pl.id)}
                  className={`flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer group ${
                    activePlaylist?.id === pl.id
                      ? "bg-slate-900 border-sky-500/60 shadow-lg shadow-sky-950/40"
                      : "bg-slate-950/60 border-slate-800/80 hover:bg-slate-900/60"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${pl.color} flex items-center justify-center text-white text-xs font-extrabold shadow-sm shrink-0`}
                    >
                      {pl.name[0]?.toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <h5 className="text-xs font-bold text-white truncate group-hover:text-sky-400 transition-colors">
                        {pl.name}
                      </h5>
                      <span className="text-[10px] text-slate-500">
                        {pl.items.length} titles
                      </span>
                    </div>
                  </div>

                  <ChevronRightIcon
                    className={`w-4 h-4 transition-transform ${
                      activePlaylist?.id === pl.id
                        ? "text-sky-400 translate-x-1"
                        : "text-slate-600"
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Active Playlist Detail Grid */}
          <div className="lg:col-span-3 space-y-6">
            {activePlaylist ? (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${activePlaylist.color} flex items-center justify-center text-white text-xl font-extrabold shadow-lg shrink-0`}
                    >
                      {activePlaylist.name[0]?.toUpperCase()}
                    </div>
                    <div className="space-y-0.5">
                      <h2 className="text-xl font-extrabold text-white">
                        {activePlaylist.name}
                      </h2>
                      {activePlaylist.description && (
                        <p className="text-xs text-slate-400">
                          {activePlaylist.description}
                        </p>
                      )}
                      <span className="text-[10px] text-slate-500 block">
                        Created {new Date(activePlaylist.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {playlists.length > 1 && (
                    <button
                      onClick={() =>
                        handleDelete(activePlaylist.id, activePlaylist.name)
                      }
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 border border-slate-800 text-xs font-semibold transition-colors cursor-pointer self-start sm:self-auto"
                    >
                      <Trash2Icon className="w-3.5 h-3.5" /> Delete Playlist
                    </button>
                  )}
                </div>

                {/* Playlist Items */}
                {activePlaylist.items.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
                    {activePlaylist.items.map((item) => (
                      <div key={`${item.isMovie ? "m" : "t"}-${item.id}`} className="relative group">
                        <MovieCard
                          id={item.id}
                          isMovie={item.isMovie}
                          poster_path={item.poster_path}
                          backdrop_path={item.backdrop_path}
                          title={item.title}
                          vote_average={item.vote_average}
                          release_date={item.release_date}
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeItemFromPlaylist(
                              activePlaylist.id,
                              item.id,
                              item.isMovie
                            );
                            addToast({
                              title: "Item Removed",
                              type: "info",
                            });
                          }}
                          className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-950/90 text-slate-400 hover:text-rose-400 border border-slate-800 opacity-0 group-hover:opacity-100 transition-opacity z-10 cursor-pointer"
                          title="Remove from playlist"
                        >
                          <Trash2Icon className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-16 text-center space-y-3 bg-slate-900/40 border border-slate-800/60 rounded-3xl">
                    <FilmIcon className="w-8 h-8 text-slate-600 mx-auto" />
                    <p className="text-xs text-slate-400">
                      No movies or TV shows added to "{activePlaylist.name}" yet.
                    </p>
                    <button
                      onClick={() => navigate("/discover")}
                      className="px-5 py-2 rounded-full bg-sky-600 text-white font-bold text-xs shadow-md cursor-pointer"
                    >
                      Discover Titles to Add
                    </button>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="py-20 text-center space-y-4 max-w-md mx-auto">
          <ListPlusIcon className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-xl font-bold text-white">No playlists found</h3>
          <button
            onClick={() => setIsCreating(true)}
            className="px-6 py-2.5 rounded-full bg-sky-600 text-white font-bold text-xs"
          >
            Create Your First Playlist
          </button>
        </div>
      )}
    </div>
  );
}

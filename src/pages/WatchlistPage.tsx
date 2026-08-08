import { useState } from "react";
import { useNavigate } from "react-router";
import { HeartIcon, Trash2Icon, FilmIcon, ClapperboardIcon, TvMinimalIcon } from "lucide-react";
import { useWatchlistStore } from "../store/useWatchlistStore";
import MovieCard from "../components/MovieCard";

export default function WatchlistPage() {
  const navigate = useNavigate();
  const { items, clearWatchlist } = useWatchlistStore();
  const [filter, setFilter] = useState<"all" | "movie" | "tv">("all");

  const filteredItems = items.filter((item) => {
    if (filter === "movie") return item.isMovie;
    if (filter === "tv") return !item.isMovie;
    return true;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <HeartIcon className="w-6 h-6 text-rose-500 fill-rose-500" />
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              My Watchlist
            </h1>
          </div>
          <p className="text-sm text-slate-400">
            {items.length} saved {items.length === 1 ? "title" : "titles"} in your personal library
          </p>
        </div>

        {/* Filter Controls & Actions */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                filter === "all"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              All ({items.length})
            </button>
            <button
              onClick={() => setFilter("movie")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                filter === "movie"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <ClapperboardIcon className="w-3.5 h-3.5" />
              Movies ({items.filter((i) => i.isMovie).length})
            </button>
            <button
              onClick={() => setFilter("tv")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                filter === "tv"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <TvMinimalIcon className="w-3.5 h-3.5" />
              TV Shows ({items.filter((i) => !i.isMovie).length})
            </button>
          </div>

          {items.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm("Are you sure you want to clear your watchlist?")) {
                  clearWatchlist();
                }
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 border border-slate-800 hover:border-rose-900/50 text-xs font-semibold transition-all cursor-pointer"
            >
              <Trash2Icon className="w-3.5 h-3.5" /> Clear All
            </button>
          )}
        </div>
      </div>

      {/* Grid of items or Empty State */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {filteredItems.map((item) => (
            <MovieCard
              key={`${item.isMovie ? "m" : "t"}-${item.id}`}
              id={item.id}
              isMovie={item.isMovie}
              poster_path={item.poster_path}
              backdrop_path={item.backdrop_path}
              title={item.title}
              vote_average={item.vote_average}
              release_date={item.release_date}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-600 shadow-xl">
            <FilmIcon className="w-8 h-8 stroke-[1.5]" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white">Your Watchlist is empty</h3>
            <p className="text-xs text-slate-400">
              {filter === "all"
                ? "You haven't saved any movies or TV shows yet. Click the heart icon on any title to save it for later."
                : `No ${filter === "movie" ? "movies" : "TV shows"} saved in your watchlist.`}
            </p>
          </div>
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
          >
            Explore Titles
          </button>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { discoverMovies, discoverTvShows, getMovieGenres } from "../api/api";
import MovieCard from "../components/MovieCard";
import SkeletonCard from "../components/SkeletonCard";
import { CompassIcon, SlidersHorizontalIcon, StarIcon, RefreshCwIcon } from "lucide-react";

interface Genre {
  id: number;
  name: string;
}

export default function DiscoverPage() {
  const [mediaType, setMediaType] = useState<"movie" | "tv">("movie");
  const [selectedGenreId, setSelectedGenreId] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<string>("popularity.desc");
  const [minRating, setMinRating] = useState<number>(0);

  const { data: genres } = useQuery({
    queryKey: ["movieGenresList"],
    queryFn: getMovieGenres,
    staleTime: 1000 * 60 * 60,
  });

  const { data: discoverData, isLoading } = useQuery({
    queryKey: ["discoverContent", mediaType, selectedGenreId, sortBy, minRating],
    queryFn: async () => {
      const params: Record<string, string | number> = {
        sort_by: sortBy,
        "vote_average.gte": minRating,
      };
      if (selectedGenreId) {
        params.with_genres = selectedGenreId;
      }

      if (mediaType === "movie") {
        return await discoverMovies(params);
      } else {
        return await discoverTvShows(params);
      }
    },
    staleTime: 1000 * 60 * 2,
  });

  const results = discoverData?.results || [];

  const handleResetFilters = () => {
    setSelectedGenreId(null);
    setSortBy("popularity.desc");
    setMinRating(0);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="border-b border-slate-800/80 pb-6 space-y-1">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500">
            <CompassIcon className="w-5 h-5" />
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Advanced Discover Hub
          </h1>
        </div>
        <p className="text-sm text-slate-400">
          Filter thousands of movies and TV shows by genres, ratings, and release years
        </p>
      </div>

      {/* Filter Control Bar */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          {/* Media Type Switcher */}
          <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800">
            <button
              onClick={() => {
                setMediaType("movie");
                setSelectedGenreId(null);
              }}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                mediaType === "movie"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Movies
            </button>
            <button
              onClick={() => {
                setMediaType("tv");
                setSelectedGenreId(null);
              }}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                mediaType === "tv"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              TV Series
            </button>
          </div>

          {/* Sort By Dropdown & Reset */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
              <SlidersHorizontalIcon className="w-4 h-4 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer"
              >
                <option value="popularity.desc">Most Popular</option>
                <option value="vote_average.desc">Highest Rated</option>
                <option value="primary_release_date.desc">Release Date (Newest)</option>
              </select>
            </div>

            <button
              onClick={handleResetFilters}
              className="flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 text-xs font-semibold transition-colors cursor-pointer"
              title="Reset Filters"
            >
              <RefreshCwIcon className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>

        {/* Rating Filter Pills */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
            Minimum Rating Threshold
          </label>
          <div className="flex items-center gap-2 flex-wrap">
            {[0, 6, 7, 8].map((score) => (
              <button
                key={score}
                onClick={() => setMinRating(score)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  minRating === score
                    ? "bg-amber-500 border-amber-400 text-slate-950 font-bold shadow-md shadow-amber-500/30"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                <StarIcon className="w-3.5 h-3.5 fill-current" />
                {score === 0 ? "Any Rating" : `${score}.0+ Rating`}
              </button>
            ))}
          </div>
        </div>

        {/* Genres Pills Grid */}
        {genres && genres.length > 0 && (
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Filter by Genre
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedGenreId(null)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  selectedGenreId === null
                    ? "bg-rose-600 border-rose-500 text-white shadow-md shadow-rose-600/30"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                All Genres
              </button>

              {genres.map((g: Genre) => (
                <button
                  key={g.id}
                  onClick={() => setSelectedGenreId(g.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    selectedGenreId === g.id
                      ? "bg-rose-600 border-rose-500 text-white shadow-md shadow-rose-600/30"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {g.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Results Grid */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Found {results.length} titles
        </h3>

        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {results.map((item: any) => (
              <MovieCard
                key={`${mediaType}-${item.id}`}
                id={item.id}
                isMovie={mediaType === "movie"}
                poster_path={item.poster_path}
                backdrop_path={item.backdrop_path}
                title={item.title || item.name}
                vote_average={item.vote_average}
                release_date={item.release_date || item.first_air_date}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center text-slate-500 text-sm">
            No titles match your filter criteria. Try resetting filters.
          </div>
        )}
      </div>
    </div>
  );
}

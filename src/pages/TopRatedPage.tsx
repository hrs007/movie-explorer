import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getTopRatedMovies, getTopRatedShows } from "../api/api";
import type { ApiResponse } from "../types/movieCollection";
import MovieCard from "../components/MovieCard";
import SkeletonCard from "../components/SkeletonCard";
import { StarIcon, ClapperboardIcon, TvMinimalIcon } from "lucide-react";

export default function TopRatedPage() {
  const [filter, setFilter] = useState<"all" | "movies" | "shows">("all");

  const { data: topRatedMovies, isLoading: isMoviesLoading } = useQuery({
    queryKey: ["topRatedMoviesPageList"],
    queryFn: async () => {
      const res: ApiResponse = await getTopRatedMovies();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  const { data: topRatedShows, isLoading: isShowsLoading } = useQuery({
    queryKey: ["topRatedShowsPageList"],
    queryFn: async () => {
      const res: ApiResponse = await getTopRatedShows();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  const isLoading = isMoviesLoading || isShowsLoading;

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500">
              <StarIcon className="w-5 h-5 fill-amber-500/20" />
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Top Rated Hall of Fame
            </h1>
          </div>
          <p className="text-sm text-slate-400">
            The highest user-rated films and television series of all time
          </p>
        </div>

        {/* Filter Switcher */}
        <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filter === "all"
                ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            All Top Rated
          </button>
          <button
            onClick={() => setFilter("movies")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filter === "movies"
                ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <ClapperboardIcon className="w-3.5 h-3.5" /> Movies
          </button>
          <button
            onClick={() => setFilter("shows")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filter === "shows"
                ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <TvMinimalIcon className="w-3.5 h-3.5" /> TV Shows
          </button>
        </div>
      </div>

      {/* Content Grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {Array.from({ length: 12 }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      ) : (
        <div className="space-y-10">
          {(filter === "all" || filter === "movies") && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <ClapperboardIcon className="w-4 h-4 text-rose-500" />
                <h2 className="text-lg font-bold text-white">Top Rated Movies</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                {topRatedMovies?.map((movie) => (
                  <MovieCard
                    key={`movie-${movie.id}`}
                    id={movie.id}
                    isMovie={true}
                    poster_path={movie.poster_path}
                    backdrop_path={movie.backdrop_path}
                    title={movie.title}
                    vote_average={movie.vote_average}
                    release_date={movie.release_date}
                  />
                ))}
              </div>
            </div>
          )}

          {(filter === "all" || filter === "shows") && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <TvMinimalIcon className="w-4 h-4 text-rose-500" />
                <h2 className="text-lg font-bold text-white">Top Rated TV Shows</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                {topRatedShows?.map((show) => (
                  <MovieCard
                    key={`show-${show.id}`}
                    id={show.id}
                    isMovie={false}
                    poster_path={show.poster_path}
                    backdrop_path={show.backdrop_path}
                    title={show.name || show.title}
                    vote_average={show.vote_average}
                    release_date={show.first_air_date}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

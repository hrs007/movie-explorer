import { useQuery } from "@tanstack/react-query";
import { getUpcomingMovies } from "../api/api";
import type { ApiResponse } from "../types/movieCollection";
import MovieCard from "../components/MovieCard";
import SkeletonCard from "../components/SkeletonCard";
import { ScrollTextIcon } from "lucide-react";

export default function UpcomingPage() {
  const { data: upcomingMovies, isLoading } = useQuery({
    queryKey: ["upcomingMoviesPageList"],
    queryFn: async () => {
      const res: ApiResponse = await getUpcomingMovies();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="border-b border-slate-800/80 pb-6 space-y-1">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-500">
            <ScrollTextIcon className="w-5 h-5" />
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Upcoming Movies
          </h1>
        </div>
        <p className="text-sm text-slate-400">
          The most anticipated upcoming theatrical releases coming soon
        </p>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {Array.from({ length: 12 }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {upcomingMovies?.map((movie) => (
            <MovieCard
              key={movie.id}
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
      )}
    </div>
  );
}

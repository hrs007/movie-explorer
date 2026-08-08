import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getNowPlayingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
} from "../api/api";
import type { ApiResponse } from "../types/movieCollection";
import MovieSection from "../components/MovieSection";
import HeroBanner from "../components/HeroBanner";
import MovieCard from "../components/MovieCard";
import SkeletonCard, { SkeletonHero } from "../components/SkeletonCard";
import {
  ClapperboardIcon,
  FlameIcon,
  StarIcon,
  PlayIcon,
  CalendarIcon,
  LayoutGridIcon,
  RowsIcon,
} from "lucide-react";

export default function MoviesPage() {
  const [activeTab, setActiveTab] = useState<"all" | "popular" | "topRated" | "nowPlaying" | "upcoming">("all");
  const [viewMode, setViewMode] = useState<"sections" | "grid">("sections");

  const { data: popularMovies, isLoading: isPopularLoading } = useQuery({
    queryKey: ["popularMoviesPage"],
    queryFn: async () => {
      const res: ApiResponse = await getPopularMovies();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  const { data: topRatedMovies, isLoading: isTopRatedLoading } = useQuery({
    queryKey: ["topRatedMoviesPage"],
    queryFn: async () => {
      const res: ApiResponse = await getTopRatedMovies();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  const { data: nowPlayingMovies, isLoading: isNowPlayingLoading } = useQuery({
    queryKey: ["nowPlayingMoviesPage"],
    queryFn: async () => {
      const res: ApiResponse = await getNowPlayingMovies();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  const { data: upcomingMovies, isLoading: isUpcomingLoading } = useQuery({
    queryKey: ["upcomingMoviesPage"],
    queryFn: async () => {
      const res: ApiResponse = await getUpcomingMovies();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  const getGridMovies = () => {
    switch (activeTab) {
      case "popular":
        return popularMovies || [];
      case "topRated":
        return topRatedMovies || [];
      case "nowPlaying":
        return nowPlayingMovies || [];
      case "upcoming":
        return upcomingMovies || [];
      case "all":
      default:
        // Combine unique movies
        const map = new Map();
        [...(popularMovies || []), ...(topRatedMovies || []), ...(nowPlayingMovies || []), ...(upcomingMovies || [])].forEach(
          (m) => map.set(m.id, m)
        );
        return Array.from(map.values());
    }
  };

  const gridMovies = getGridMovies();
  const isLoading = isPopularLoading || isTopRatedLoading || isNowPlayingLoading || isUpcomingLoading;

  return (
    <div className="space-y-8 pb-16">
      {/* Featured Banner */}
      {isPopularLoading ? (
        <SkeletonHero />
      ) : (
        popularMovies && <HeroBanner items={popularMovies} isMovie={true} />
      )}

      {/* Control Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2">
          <ClapperboardIcon className="w-6 h-6 text-rose-500" />
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Explore Movies
          </h1>
        </div>

        {/* Category Tabs & Grid View Switcher */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === "all"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              All Categories
            </button>
            <button
              onClick={() => setActiveTab("popular")}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === "popular"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <FlameIcon className="w-3 h-3 text-rose-400" /> Popular
            </button>
            <button
              onClick={() => setActiveTab("topRated")}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === "topRated"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <StarIcon className="w-3 h-3 text-amber-400" /> Top Rated
            </button>
            <button
              onClick={() => setActiveTab("nowPlaying")}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === "nowPlaying"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <PlayIcon className="w-3 h-3 text-emerald-400" /> Now Playing
            </button>
            <button
              onClick={() => setActiveTab("upcoming")}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === "upcoming"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <CalendarIcon className="w-3 h-3 text-sky-400" /> Upcoming
            </button>
          </div>

          <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setViewMode("sections")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === "sections"
                  ? "bg-slate-800 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Carousel View"
            >
              <RowsIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-slate-800 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Grid View"
            >
              <LayoutGridIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Render based on view mode or active tab */}
      {viewMode === "grid" || activeTab !== "all" ? (
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
            Showing {gridMovies.length} movies
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {isLoading
              ? Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
              : gridMovies.map((movie) => (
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
        </div>
      ) : (
        <div className="space-y-10">
          <MovieSection
            title="Popular Movies"
            subtitle="Current fan favorites"
            icon={<FlameIcon className="w-5 h-5 text-rose-500" />}
            items={popularMovies}
            isMovie={true}
            isLoading={isPopularLoading}
          />
          <MovieSection
            title="Top Rated Movies"
            subtitle="Highest user review ratings"
            icon={<StarIcon className="w-5 h-5 text-amber-500" />}
            items={topRatedMovies}
            isMovie={true}
            isLoading={isTopRatedLoading}
          />
          <MovieSection
            title="Now Playing"
            subtitle="In theaters now"
            icon={<PlayIcon className="w-5 h-5 text-emerald-500" />}
            items={nowPlayingMovies}
            isMovie={true}
            isLoading={isNowPlayingLoading}
          />
          <MovieSection
            title="Upcoming Releases"
            subtitle="Coming soon to theaters"
            icon={<CalendarIcon className="w-5 h-5 text-sky-500" />}
            items={upcomingMovies}
            isMovie={true}
            isLoading={isUpcomingLoading}
          />
        </div>
      )}
    </div>
  );
}

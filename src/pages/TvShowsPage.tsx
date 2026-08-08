import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getAiringTodayShows,
  getPopularShows,
  getTopRatedShows,
  getOnTheAirShows,
} from "../api/api";
import type { ApiResponse } from "../types/movieCollection";
import MovieSection from "../components/MovieSection";
import HeroBanner from "../components/HeroBanner";
import MovieCard from "../components/MovieCard";
import SkeletonCard, { SkeletonHero } from "../components/SkeletonCard";
import {
  TvMinimalIcon,
  FlameIcon,
  StarIcon,
  RadioIcon,
  CalendarCheckIcon,
  LayoutGridIcon,
  RowsIcon,
} from "lucide-react";

export default function TvShowsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "popular" | "topRated" | "onTheAir" | "airingToday">("all");
  const [viewMode, setViewMode] = useState<"sections" | "grid">("sections");

  const { data: popularShows, isLoading: isPopularLoading } = useQuery({
    queryKey: ["popularShowsPage"],
    queryFn: async () => {
      const res: ApiResponse = await getPopularShows();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  const { data: topRatedShows, isLoading: isTopRatedLoading } = useQuery({
    queryKey: ["topRatedShowsPage"],
    queryFn: async () => {
      const res: ApiResponse = await getTopRatedShows();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  const { data: onTheAirShows, isLoading: isOnTheAirLoading } = useQuery({
    queryKey: ["onTheAirShowsPage"],
    queryFn: async () => {
      const res: ApiResponse = await getOnTheAirShows();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  const { data: airingTodayShows, isLoading: isAiringTodayLoading } = useQuery({
    queryKey: ["airingTodayShowsPage"],
    queryFn: async () => {
      const res: ApiResponse = await getAiringTodayShows();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  const getGridShows = () => {
    switch (activeTab) {
      case "popular":
        return popularShows || [];
      case "topRated":
        return topRatedShows || [];
      case "onTheAir":
        return onTheAirShows || [];
      case "airingToday":
        return airingTodayShows || [];
      case "all":
      default:
        const map = new Map();
        [...(popularShows || []), ...(topRatedShows || []), ...(onTheAirShows || []), ...(airingTodayShows || [])].forEach(
          (s) => map.set(s.id, s)
        );
        return Array.from(map.values());
    }
  };

  const gridShows = getGridShows();
  const isLoading = isPopularLoading || isTopRatedLoading || isOnTheAirLoading || isAiringTodayLoading;

  return (
    <div className="space-y-8 pb-16">
      {/* Featured TV Spotlight */}
      {isPopularLoading ? (
        <SkeletonHero />
      ) : (
        popularShows && <HeroBanner items={popularShows} isMovie={false} />
      )}

      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2">
          <TvMinimalIcon className="w-6 h-6 text-rose-500" />
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Explore TV Shows
          </h1>
        </div>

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
              All Shows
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
              onClick={() => setActiveTab("onTheAir")}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === "onTheAir"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <RadioIcon className="w-3 h-3 text-indigo-400" /> On The Air
            </button>
            <button
              onClick={() => setActiveTab("airingToday")}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === "airingToday"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <CalendarCheckIcon className="w-3 h-3 text-emerald-400" /> Airing Today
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

      {/* Render Mode */}
      {viewMode === "grid" || activeTab !== "all" ? (
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
            Showing {gridShows.length} series
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {isLoading
              ? Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
              : gridShows.map((show) => (
                  <MovieCard
                    key={show.id}
                    id={show.id}
                    isMovie={false}
                    poster_path={show.poster_path}
                    backdrop_path={show.backdrop_path}
                    title={show.name || show.title}
                    vote_average={show.vote_average}
                    release_date={show.first_air_date || show.release_date}
                  />
                ))}
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          <MovieSection
            title="Popular TV Shows"
            subtitle="Trending television series"
            icon={<FlameIcon className="w-5 h-5 text-rose-500" />}
            items={popularShows}
            isMovie={false}
            isLoading={isPopularLoading}
          />
          <MovieSection
            title="Top Rated TV Shows"
            subtitle="Highest rated television series"
            icon={<StarIcon className="w-5 h-5 text-amber-500" />}
            items={topRatedShows}
            isMovie={false}
            isLoading={isTopRatedLoading}
          />
          <MovieSection
            title="On The Air"
            subtitle="Currently broadcasting seasons"
            icon={<RadioIcon className="w-5 h-5 text-indigo-500" />}
            items={onTheAirShows}
            isMovie={false}
            isLoading={isOnTheAirLoading}
          />
          <MovieSection
            title="Airing Today"
            subtitle="Episodes airing on television today"
            icon={<CalendarCheckIcon className="w-5 h-5 text-emerald-500" />}
            items={airingTodayShows}
            isMovie={false}
            isLoading={isAiringTodayLoading}
          />
        </div>
      )}
    </div>
  );
}

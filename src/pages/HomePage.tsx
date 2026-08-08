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
import { SkeletonHero } from "../components/SkeletonCard";
import { FlameIcon, StarIcon, ClapperboardIcon, CalendarIcon } from "lucide-react";

export default function HomePage() {
  const { data: popularMovies, isLoading: isPopularLoading } = useQuery({
    queryKey: ["popularMovies"],
    queryFn: async () => {
      const res: ApiResponse = await getPopularMovies();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  const { data: topRatedMovies, isLoading: isTopRatedLoading } = useQuery({
    queryKey: ["topRatedMovies"],
    queryFn: async () => {
      const res: ApiResponse = await getTopRatedMovies();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  const { data: nowPlayingMovies, isLoading: isNowPlayingLoading } = useQuery({
    queryKey: ["nowPlayingMovies"],
    queryFn: async () => {
      const res: ApiResponse = await getNowPlayingMovies();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  const { data: upcomingMovies, isLoading: isUpcomingLoading } = useQuery({
    queryKey: ["upcomingMovies"],
    queryFn: async () => {
      const res: ApiResponse = await getUpcomingMovies();
      return res.results;
    },
    staleTime: 1000 * 60 * 5,
  });

  return (
    <div className="space-y-6 pb-16">
      {/* Featured Hero Banner */}
      {isPopularLoading ? (
        <SkeletonHero />
      ) : (
        popularMovies && <HeroBanner items={popularMovies} isMovie={true} />
      )}

      {/* Popular Movies Section */}
      <MovieSection
        title="Popular Movies"
        subtitle="Most watched movies right now"
        icon={<FlameIcon className="w-5 h-5" />}
        items={popularMovies}
        isMovie={true}
        isLoading={isPopularLoading}
      />

      {/* Top Rated Section */}
      <MovieSection
        title="Top Rated Movies"
        subtitle="Critically acclaimed masterpieces"
        icon={<StarIcon className="w-5 h-5" />}
        items={topRatedMovies}
        isMovie={true}
        isLoading={isTopRatedLoading}
      />

      {/* Now Playing Section */}
      <MovieSection
        title="Now Playing in Theaters"
        subtitle="Currently screening in cinemas worldwide"
        icon={<ClapperboardIcon className="w-5 h-5" />}
        items={nowPlayingMovies}
        isMovie={true}
        isLoading={isNowPlayingLoading}
      />

      {/* Upcoming Movies Section */}
      <MovieSection
        title="Upcoming Releases"
        subtitle="Anticipated blockbusters coming soon"
        icon={<CalendarIcon className="w-5 h-5" />}
        items={upcomingMovies}
        isMovie={true}
        isLoading={isUpcomingLoading}
      />
    </div>
  );
}

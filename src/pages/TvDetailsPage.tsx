import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router";
import {
  baseImageUrl,
  getTvShowDetails,
  getTvVideos,
  getSimilarTvShows,
  getTvCredits,
  getTvReviews,
} from "../api/api";
import type { ShowDetails } from "../types/tvDetails";
import { useWatchlistStore } from "../store/useWatchlistStore";
import MovieSection from "../components/MovieSection";
import TrailerModal from "../components/TrailerModal";
import CastSlider from "../components/CastSlider";
import ReviewsSection from "../components/ReviewsSection";
import ShareModal from "../components/ShareModal";
import AddToPlaylistModal from "../components/AddToPlaylistModal";
import {
  StarIcon,
  HeartIcon,
  PlayIcon,
  TvMinimalIcon,
  CalendarIcon,
  GlobeIcon,
  LayersIcon,
  FilmIcon,
  ExternalLinkIcon,
  ArrowLeftIcon,
  UserIcon,
  Share2Icon,
  ListPlusIcon,
} from "lucide-react";

export default function TvDetailsPage() {
  const params = useParams();
  const navigate = useNavigate();
  const id = params.id ? params.id : "";

  const [trailerModalOpen, setTrailerModalOpen] = useState(false);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);

  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [playlistModalOpen, setPlaylistModalOpen] = useState(false);

  const { isBookmarked, toggleItem } = useWatchlistStore();

  const { data: showDetails, isLoading } = useQuery({
    queryKey: ["tvShowDetail", id],
    queryFn: async () => {
      const res: ShowDetails = await getTvShowDetails(id);
      return res;
    },
    staleTime: 1000 * 60 * 5,
  });

  const { data: creditsData } = useQuery({
    queryKey: ["tvCredits", id],
    queryFn: () => getTvCredits(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });

  const { data: reviewsData } = useQuery({
    queryKey: ["tvReviews", id],
    queryFn: () => getTvReviews(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });

  const { data: similarShows } = useQuery({
    queryKey: ["similarTvShows", id],
    queryFn: async () => {
      const res = await getSimilarTvShows(id);
      return res.results;
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) {
    return (
      <div className="py-20 text-center space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-rose-600 border-t-transparent animate-spin mx-auto" />
        <p className="text-slate-400 text-sm">Loading TV show details...</p>
      </div>
    );
  }

  if (!showDetails) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-white">TV Show not found</h2>
        <button
          onClick={() => navigate("/tv-shows")}
          className="px-6 py-2 rounded-full bg-rose-600 text-white font-semibold text-xs"
        >
          Back to TV Shows
        </button>
      </div>
    );
  }

  const bookmarked = isBookmarked(showDetails.id, false);

  const handlePlayTrailer = async () => {
    try {
      const data = await getTvVideos(showDetails.id);
      const results = data.results || [];
      const officialTrailer =
        results.find(
          (v: { type: string; site: string }) =>
            v.type === "Trailer" && v.site === "YouTube"
        ) || results[0];
      setTrailerKey(officialTrailer ? officialTrailer.key : null);
    } catch {
      setTrailerKey(null);
    }
    setTrailerModalOpen(true);
  };

  const handleToggleBookmark = () => {
    toggleItem({
      id: showDetails.id,
      isMovie: false,
      title: showDetails.name,
      poster_path: showDetails.poster_path,
      backdrop_path: showDetails.backdrop_path,
      vote_average: showDetails.vote_average,
      release_date: showDetails.first_air_date,
    });
  };

  const runtime = showDetails.episode_run_time?.[0]
    ? `${showDetails.episode_run_time[0]} mins / ep`
    : null;

  return (
    <div className="space-y-12 pb-20">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-semibold transition-all cursor-pointer shadow-md"
      >
        <ArrowLeftIcon className="w-4 h-4" /> Back
      </button>

      {/* Hero Header Banner */}
      <div className="relative w-full rounded-3xl overflow-hidden bg-slate-950 border border-slate-800/80 shadow-2xl">
        {/* Backdrop Image */}
        <div className="absolute inset-0">
          {showDetails.backdrop_path ? (
            <img
              src={`${baseImageUrl}/original/${showDetails.backdrop_path}`}
              alt={showDetails.name}
              className="w-full h-full object-cover object-center opacity-30 blur-sm scale-105"
            />
          ) : (
            <div className="w-full h-full bg-slate-900" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090d16] via-[#090d16]/80 to-transparent" />
        </div>

        {/* Content Details Grid */}
        <div className="relative z-10 p-6 md:p-10 flex flex-col md:flex-row gap-8 items-start">
          {/* Poster & CTA */}
          <div className="w-44 md:w-64 shrink-0 mx-auto md:mx-0 space-y-4">
            <div className="relative aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border border-slate-700/60 bg-slate-900">
              {showDetails.poster_path ? (
                <img
                  src={`${baseImageUrl}/w500/${showDetails.poster_path}`}
                  alt={showDetails.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-600">
                  <FilmIcon className="w-12 h-12" />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <button
                onClick={handlePlayTrailer}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
              >
                <PlayIcon className="w-4 h-4 fill-current" /> Watch Trailer
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleToggleBookmark}
                  className={`flex-1 flex items-center justify-center gap-1.5 p-2.5 rounded-xl border transition-all cursor-pointer text-xs font-semibold ${
                    bookmarked
                      ? "bg-rose-600 border-rose-500 text-white shadow-lg shadow-rose-600/40"
                      : "bg-slate-900/90 border-slate-700 text-slate-300 hover:text-white"
                  }`}
                  title={bookmarked ? "Remove from Watchlist" : "Add to Watchlist"}
                >
                  <HeartIcon className={`w-4 h-4 ${bookmarked ? "fill-current" : ""}`} />
                  <span>{bookmarked ? "Saved" : "Watchlist"}</span>
                </button>

                <button
                  onClick={() => setPlaylistModalOpen(true)}
                  className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Add to Custom Playlist"
                >
                  <ListPlusIcon className="w-4 h-4 text-sky-400" />
                </button>

                <button
                  onClick={() => setShareModalOpen(true)}
                  className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Share Show"
                >
                  <Share2Icon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Details Column */}
          <div className="flex-1 space-y-5 text-slate-200">
            {/* Title & Tagline */}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
                  {showDetails.name}
                </h1>
                {showDetails.adult && (
                  <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-400 border border-rose-800 text-[10px] font-bold uppercase tracking-wider">
                    18+ Adult
                  </span>
                )}
              </div>

              {showDetails.tagline && (
                <p className="text-slate-400 italic text-sm md:text-base">
                  "{showDetails.tagline}"
                </p>
              )}
            </div>

            {/* Rating & Stats Badges */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
              {showDetails.vote_average > 0 && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/30 text-amber-400">
                  <StarIcon className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-bold">
                    {showDetails.vote_average.toFixed(1)}
                  </span>
                  <span className="text-slate-500 font-normal">
                    ({showDetails.vote_count.toLocaleString()} votes)
                  </span>
                </div>
              )}

              {showDetails.first_air_date && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/60 text-slate-300">
                  <CalendarIcon className="w-4 h-4 text-slate-400" />
                  <span>First Aired {showDetails.first_air_date}</span>
                </div>
              )}

              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/60 text-slate-300">
                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                <span>{showDetails.status}</span>
              </div>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap items-center gap-2">
              {showDetails.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="px-3 py-1 rounded-lg bg-rose-950/40 border border-rose-800/40 text-rose-300 text-xs font-semibold"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            {/* Overview */}
            <div className="space-y-2 pt-2">
              <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
                Synopsis
              </h3>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-3xl">
                {showDetails.overview || "No overview available."}
              </p>
            </div>

            {/* TV Series Specific Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800/80">
              <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800/60">
                <span className="text-[11px] text-slate-400 block font-medium">Seasons</span>
                <span className="text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                  <LayersIcon className="w-3.5 h-3.5 text-rose-400" />
                  {showDetails.number_of_seasons} Seasons
                </span>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800/60">
                <span className="text-[11px] text-slate-400 block font-medium">Episodes</span>
                <span className="text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                  <TvMinimalIcon className="w-3.5 h-3.5 text-rose-400" />
                  {showDetails.number_of_episodes} Episodes
                </span>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800/60">
                <span className="text-[11px] text-slate-400 block font-medium">Episode Runtime</span>
                <span className="text-sm font-bold text-white mt-0.5 block">
                  {runtime || "N/A"}
                </span>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800/60">
                <span className="text-[11px] text-slate-400 block font-medium">Original Language</span>
                <span className="text-sm font-bold text-white uppercase flex items-center gap-1 mt-0.5">
                  <GlobeIcon className="w-3.5 h-3.5 text-sky-400" />
                  {showDetails.original_language}
                </span>
              </div>
            </div>

            {/* Creators & Networks */}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              {showDetails.created_by && showDetails.created_by.length > 0 && (
                <div className="space-y-1">
                  <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">
                    Created By
                  </span>
                  <div className="flex items-center gap-2">
                    {showDetails.created_by.map((creator) => (
                      <span
                        key={creator.id}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800"
                      >
                        <UserIcon className="w-3 h-3 text-rose-400" />
                        {creator.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {showDetails.networks && showDetails.networks.length > 0 && (
                <div className="space-y-1">
                  <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">
                    Network
                  </span>
                  <div className="flex items-center gap-3">
                    {showDetails.networks.map((net) => (
                      <div
                        key={net.id}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-slate-900 px-3 py-1 rounded-lg border border-slate-800"
                      >
                        {net.logo_path && (
                          <img
                            src={`${baseImageUrl}/w92/${net.logo_path}`}
                            alt={net.name}
                            className="h-4 object-contain filter invert brightness-200"
                          />
                        )}
                        <span>{net.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* External Link */}
            {showDetails.homepage && (
              <div className="pt-2">
                <a
                  href={showDetails.homepage}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
                >
                  <ExternalLinkIcon className="w-3.5 h-3.5" /> Official Show Page
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Cast & Crew Section */}
      {creditsData?.cast && creditsData.cast.length > 0 && (
        <CastSlider cast={creditsData.cast} />
      )}

      {/* Seasons Showcase */}
      {showDetails.seasons && showDetails.seasons.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
            Seasons Overview ({showDetails.seasons.length})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {showDetails.seasons.map((season) => (
              <div
                key={season.id}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden flex flex-col p-3 space-y-2"
              >
                <div className="aspect-[2/3] rounded-xl overflow-hidden bg-slate-800">
                  {season.poster_path ? (
                    <img
                      src={`${baseImageUrl}/w300/${season.poster_path}`}
                      alt={season.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-600">
                      <TvMinimalIcon className="w-8 h-8" />
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white truncate">
                    {season.name}
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    {season.episode_count} Episodes
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reviews Section */}
      <ReviewsSection
        mediaId={showDetails.id}
        isMovie={false}
        tmdbReviews={reviewsData?.results || []}
      />

      {/* Similar TV Shows Section */}
      {similarShows && similarShows.length > 0 && (
        <MovieSection
          title="More Like This"
          subtitle="Recommended similar television shows"
          icon={<TvMinimalIcon className="w-5 h-5 text-rose-500" />}
          items={similarShows}
          isMovie={false}
        />
      )}

      <TrailerModal
        videoKey={trailerKey}
        title={showDetails.name}
        isOpen={trailerModalOpen}
        onClose={() => setTrailerModalOpen(false)}
      />

      <ShareModal
        title={showDetails.name}
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />

      <AddToPlaylistModal
        item={{
          id: showDetails.id,
          isMovie: false,
          title: showDetails.name,
          poster_path: showDetails.poster_path,
          backdrop_path: showDetails.backdrop_path,
          vote_average: showDetails.vote_average,
          release_date: showDetails.first_air_date,
        }}
        isOpen={playlistModalOpen}
        onClose={() => setPlaylistModalOpen(false)}
      />
    </div>
  );
}

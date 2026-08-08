import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router";
import {
  baseImageUrl,
  getMovieDetails,
  getMovieVideos,
  getSimilarMovies,
  getMovieCredits,
  getMovieReviews,
} from "../api/api";
import type { MovieDetails } from "../types/movieDetails";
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
  ClockIcon,
  CalendarIcon,
  GlobeIcon,
  DollarSignIcon,
  FilmIcon,
  ExternalLinkIcon,
  ArrowLeftIcon,
  SparklesIcon,
  Share2Icon,
  ListPlusIcon,
} from "lucide-react";

export default function MovieDetailsPage() {
  const params = useParams();
  const navigate = useNavigate();
  const id = params.id ? params.id : "";

  const [trailerModalOpen, setTrailerModalOpen] = useState(false);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);

  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [playlistModalOpen, setPlaylistModalOpen] = useState(false);

  const { isBookmarked, toggleItem } = useWatchlistStore();

  const { data: movieDetails, isLoading } = useQuery({
    queryKey: ["movieDetail", id],
    queryFn: async () => {
      const res: MovieDetails = await getMovieDetails(id);
      return res;
    },
    staleTime: 1000 * 60 * 5,
  });

  const { data: creditsData } = useQuery({
    queryKey: ["movieCredits", id],
    queryFn: () => getMovieCredits(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });

  const { data: reviewsData } = useQuery({
    queryKey: ["movieReviews", id],
    queryFn: () => getMovieReviews(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });

  const { data: similarMovies } = useQuery({
    queryKey: ["similarMovies", id],
    queryFn: async () => {
      const res = await getSimilarMovies(id);
      return res.results;
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) {
    return (
      <div className="py-20 text-center space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-rose-600 border-t-transparent animate-spin mx-auto" />
        <p className="text-slate-400 text-sm">Loading movie details...</p>
      </div>
    );
  }

  if (!movieDetails) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-white">Movie not found</h2>
        <button
          onClick={() => navigate("/movies")}
          className="px-6 py-2 rounded-full bg-rose-600 text-white font-semibold text-xs"
        >
          Back to Movies
        </button>
      </div>
    );
  }

  const bookmarked = isBookmarked(movieDetails.id, true);

  const handlePlayTrailer = async () => {
    try {
      const data = await getMovieVideos(movieDetails.id);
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
      id: movieDetails.id,
      isMovie: true,
      title: movieDetails.title,
      poster_path: movieDetails.poster_path,
      backdrop_path: movieDetails.backdrop_path,
      vote_average: movieDetails.vote_average,
      release_date: movieDetails.release_date,
    });
  };

  const formatCurrency = (amount: number) => {
    if (!amount) return "N/A";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatRuntime = (mins: number) => {
    if (!mins) return "N/A";
    const hours = Math.floor(mins / 60);
    const remainder = mins % 60;
    return `${hours}h ${remainder}m`;
  };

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
        {/* Backdrop Background */}
        <div className="absolute inset-0">
          {movieDetails.backdrop_path ? (
            <img
              src={`${baseImageUrl}/original/${movieDetails.backdrop_path}`}
              alt={movieDetails.title}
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
              {movieDetails.poster_path ? (
                <img
                  src={`${baseImageUrl}/w500/${movieDetails.poster_path}`}
                  alt={movieDetails.title}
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
                  title="Share Movie"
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
                  {movieDetails.title}
                </h1>
                {movieDetails.adult && (
                  <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-400 border border-rose-800 text-[10px] font-bold uppercase tracking-wider">
                    18+ Adult
                  </span>
                )}
              </div>

              {movieDetails.tagline && (
                <p className="text-slate-400 italic text-sm md:text-base">
                  "{movieDetails.tagline}"
                </p>
              )}
            </div>

            {/* Rating & Quick Stats Badges */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
              {movieDetails.vote_average > 0 && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/30 text-amber-400">
                  <StarIcon className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-bold">
                    {movieDetails.vote_average.toFixed(1)}
                  </span>
                  <span className="text-slate-500 font-normal">
                    ({movieDetails.vote_count.toLocaleString()} votes)
                  </span>
                </div>
              )}

              {movieDetails.runtime > 0 && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/60 text-slate-300">
                  <ClockIcon className="w-4 h-4 text-slate-400" />
                  <span>{formatRuntime(movieDetails.runtime)}</span>
                </div>
              )}

              {movieDetails.release_date && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/60 text-slate-300">
                  <CalendarIcon className="w-4 h-4 text-slate-400" />
                  <span>{movieDetails.release_date}</span>
                </div>
              )}

              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/60 text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>{movieDetails.status}</span>
              </div>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap items-center gap-2">
              {movieDetails.genres?.map((genre) => (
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
                Overview
              </h3>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-3xl">
                {movieDetails.overview || "No overview available."}
              </p>
            </div>

            {/* Financials & Key Info */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800/80">
              <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800/60">
                <span className="text-[11px] text-slate-400 block font-medium">Budget</span>
                <span className="text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                  <DollarSignIcon className="w-3.5 h-3.5 text-emerald-400" />
                  {formatCurrency(movieDetails.budget)}
                </span>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800/60">
                <span className="text-[11px] text-slate-400 block font-medium">Box Office Revenue</span>
                <span className="text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                  <DollarSignIcon className="w-3.5 h-3.5 text-emerald-400" />
                  {formatCurrency(movieDetails.revenue)}
                </span>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800/60">
                <span className="text-[11px] text-slate-400 block font-medium">Language</span>
                <span className="text-sm font-bold text-white uppercase flex items-center gap-1 mt-0.5">
                  <GlobeIcon className="w-3.5 h-3.5 text-sky-400" />
                  {movieDetails.original_language}
                </span>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800/60">
                <span className="text-[11px] text-slate-400 block font-medium">Origin Country</span>
                <span className="text-sm font-bold text-white mt-0.5 block truncate">
                  {movieDetails.origin_country?.join(", ") || "N/A"}
                </span>
              </div>
            </div>

            {/* External Links */}
            {movieDetails.homepage && (
              <div className="pt-2">
                <a
                  href={movieDetails.homepage}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
                >
                  <ExternalLinkIcon className="w-3.5 h-3.5" /> Official Movie Homepage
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

      {/* Movie Franchise Collection Banner */}
      {movieDetails.belongs_to_collection && (
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 border border-slate-800 p-6 md:p-8 space-y-4">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
            <SparklesIcon className="w-4 h-4" /> Part of Franchise
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {movieDetails.belongs_to_collection.poster_path && (
              <img
                src={`${baseImageUrl}/w300/${movieDetails.belongs_to_collection.poster_path}`}
                alt={movieDetails.belongs_to_collection.name}
                className="w-24 h-36 rounded-xl object-cover shadow-lg border border-slate-700/60 shrink-0"
              />
            )}
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-xl font-bold text-white">
                {movieDetails.belongs_to_collection.name}
              </h3>
              <p className="text-xs text-slate-400">
                Explore the complete universe and related film series collection.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Reviews Section */}
      <ReviewsSection
        mediaId={movieDetails.id}
        isMovie={true}
        tmdbReviews={reviewsData?.results || []}
      />

      {/* Similar Movies Section */}
      {similarMovies && similarMovies.length > 0 && (
        <MovieSection
          title="More Like This"
          subtitle="Recommended similar movies you might enjoy"
          icon={<FilmIcon className="w-5 h-5 text-rose-500" />}
          items={similarMovies}
          isMovie={true}
        />
      )}

      <TrailerModal
        videoKey={trailerKey}
        title={movieDetails.title}
        isOpen={trailerModalOpen}
        onClose={() => setTrailerModalOpen(false)}
      />

      <ShareModal
        title={movieDetails.title}
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />

      <AddToPlaylistModal
        item={{
          id: movieDetails.id,
          isMovie: true,
          title: movieDetails.title,
          poster_path: movieDetails.poster_path,
          backdrop_path: movieDetails.backdrop_path,
          vote_average: movieDetails.vote_average,
          release_date: movieDetails.release_date,
        }}
        isOpen={playlistModalOpen}
        onClose={() => setPlaylistModalOpen(false)}
      />
    </div>
  );
}

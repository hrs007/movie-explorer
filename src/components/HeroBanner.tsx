import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  PlayIcon,
  InfoIcon,
  StarIcon,
  HeartIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FlameIcon,
} from "lucide-react";
import { baseImageUrl, getMovieVideos } from "../api/api";
import { useWatchlistStore } from "../store/useWatchlistStore";
import TrailerModal from "./TrailerModal";

export interface HeroMovieItem {
  id: number;
  title?: string;
  name?: string;
  backdrop_path: string | null;
  poster_path: string | null;
  overview: string;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  media_type?: string;
}

interface HeroBannerProps {
  items: HeroMovieItem[];
  isMovie?: boolean;
}

export default function HeroBanner({ items, isMovie = true }: HeroBannerProps) {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [trailerModalOpen, setTrailerModalOpen] = useState(false);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const { isBookmarked, toggleItem } = useWatchlistStore();

  const activeItems = items.slice(0, 6);
  const current = activeItems[currentIndex] || activeItems[0];

  // Auto rotate carousel every 6s unless hovered
  useEffect(() => {
    if (activeItems.length <= 1 || isHovered) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeItems.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeItems.length, isHovered]);

  if (!current) return null;

  const title = current.title || current.name || "Featured Title";
  const date = current.release_date || current.first_air_date;
  const year = date ? new Date(date).getFullYear() : null;
  const itemIsMovie = current.media_type ? current.media_type === "movie" : isMovie;

  const bookmarked = isBookmarked(current.id, itemIsMovie);

  const handlePlayTrailer = async () => {
    try {
      const data = await getMovieVideos(current.id);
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

  const handleMoreInfo = () => {
    if (itemIsMovie) {
      navigate(`/movies/${current.id}`);
    } else {
      navigate(`/tv-shows/${current.id}`);
    }
  };

  const handleToggleBookmark = () => {
    toggleItem({
      id: current.id,
      isMovie: itemIsMovie,
      title,
      poster_path: current.poster_path,
      backdrop_path: current.backdrop_path,
      vote_average: current.vote_average,
      release_date: date,
    });
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % activeItems.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + activeItems.length) % activeItems.length);
  };

  return (
    <>
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full h-[65vh] min-h-[460px] max-h-[650px] rounded-3xl overflow-hidden shadow-2xl bg-slate-950 group my-6 border border-slate-800/60"
      >
        {/* Backdrop Image with gradient overlays */}
        <div className="absolute inset-0">
          {current.backdrop_path ? (
            <img
              src={`${baseImageUrl}/original/${current.backdrop_path}`}
              alt={title}
              className="w-full h-full object-cover object-top transition-all duration-700 scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-slate-950 via-slate-900 to-rose-950" />
          )}

          {/* Gradient overlays for cinematic depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090d16] via-[#090d16]/80 to-transparent w-full md:w-3/4" />
        </div>

        {/* Hero Content Overlay */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-end pb-12 pt-20">
          <div className="max-w-2xl space-y-4">
            {/* Top Badge */}
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600/90 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-rose-600/30">
                <FlameIcon className="w-3.5 h-3.5" /> Featured Spotlight
              </span>

              {current.vote_average > 0 && (
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-amber-500/30 text-amber-400 text-xs font-bold">
                  <StarIcon className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{current.vote_average.toFixed(1)} / 10</span>
                </div>
              )}

              {year && (
                <span className="text-slate-300 text-xs font-medium px-2.5 py-1 rounded-full bg-slate-900/60 backdrop-blur-md border border-slate-700/50">
                  {year}
                </span>
              )}
            </div>

            {/* Main Title */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none drop-shadow-md">
              {title}
            </h1>

            {/* Overview */}
            <p className="text-slate-300 text-sm md:text-base line-clamp-3 leading-relaxed max-w-xl font-normal drop-shadow-sm">
              {current.overview}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={handlePlayTrailer}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm transition-all duration-300 shadow-xl shadow-rose-600/40 hover:scale-105 cursor-pointer"
              >
                <PlayIcon className="w-4 h-4 fill-current ml-0.5" /> Watch Trailer
              </button>

              <button
                onClick={handleMoreInfo}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-slate-800/90 hover:bg-slate-700 text-slate-100 font-semibold text-sm transition-all duration-300 border border-slate-700/80 hover:scale-105 backdrop-blur-md cursor-pointer"
              >
                <InfoIcon className="w-4 h-4" /> More Info
              </button>

              <button
                onClick={handleToggleBookmark}
                className={`p-3 rounded-full border transition-all duration-300 backdrop-blur-md cursor-pointer ${
                  bookmarked
                    ? "bg-rose-600/90 border-rose-500 text-white shadow-lg shadow-rose-600/40 scale-105"
                    : "bg-slate-900/80 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800"
                }`}
                title={bookmarked ? "Remove from Watchlist" : "Add to Watchlist"}
              >
                <HeartIcon className={`w-4 h-4 ${bookmarked ? "fill-current" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Prev / Next Controls */}
        {activeItems.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/50 hover:bg-slate-900 text-slate-300 hover:text-white border border-slate-800/60 backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeftIcon className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/50 hover:bg-slate-900 text-slate-300 hover:text-white border border-slate-800/60 backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRightIcon className="w-5 h-5" />
            </button>

            {/* Slide Indicator Dots */}
            <div className="absolute bottom-4 right-8 z-20 flex items-center gap-2">
              {activeItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? "w-8 bg-rose-500"
                      : "w-2 bg-slate-700/80 hover:bg-slate-500"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <TrailerModal
        videoKey={trailerKey}
        title={title}
        isOpen={trailerModalOpen}
        onClose={() => setTrailerModalOpen(false)}
      />
    </>
  );
}

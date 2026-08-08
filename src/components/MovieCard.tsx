import { useState } from "react";
import { useNavigate } from "react-router";
import { StarIcon, HeartIcon, PlayIcon, FilmIcon } from "lucide-react";
import { baseImageUrl } from "../api/api";
import { useWatchlistStore } from "../store/useWatchlistStore";

export interface MovieCardProps {
  poster_path: string | null;
  id: number;
  isMovie: boolean;
  title?: string;
  vote_average?: number;
  release_date?: string;
  backdrop_path?: string | null;
}

export default function MovieCard({
  poster_path,
  id,
  isMovie,
  title,
  vote_average,
  release_date,
  backdrop_path,
}: MovieCardProps) {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  const { isBookmarked, toggleItem } = useWatchlistStore();

  const bookmarked = isBookmarked(id, isMovie);

  const handleClick = () => {
    if (isMovie) {
      navigate(`/movies/${id}`);
    } else {
      navigate(`/tv-shows/${id}`);
    }
  };

  const handleBookmarkToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleItem({
      id,
      isMovie,
      title: title || (isMovie ? "Movie" : "TV Show"),
      poster_path,
      backdrop_path,
      vote_average,
      release_date,
    });
  };

  const year = release_date ? new Date(release_date).getFullYear() : null;

  return (
    <div
      onClick={handleClick}
      className="group relative shrink-0 w-36 md:w-52 cursor-pointer flex flex-col gap-2 transition-all duration-300 transform hover:-translate-y-2"
    >
      {/* Poster Container */}
      <div className="relative aspect-[2/3] w-full rounded-2xl overflow-hidden bg-slate-800/80 border border-slate-800/80 shadow-lg group-hover:shadow-rose-950/40 group-hover:border-slate-700/60 transition-all duration-300">
        {!imageError && poster_path ? (
          <img
            src={`${baseImageUrl}/w500/${poster_path}`}
            alt={title || "Poster"}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-slate-500 text-center">
            <FilmIcon className="w-10 h-10 mb-2 stroke-[1.5] text-slate-600" />
            <span className="text-xs font-medium line-clamp-2">{title || "No Image"}</span>
          </div>
        )}

        {/* Hover Dark Overlay & Quick Play Icon */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-rose-600/90 text-white flex items-center justify-center shadow-lg shadow-rose-600/50 transform scale-75 group-hover:scale-100 transition-transform duration-300">
            <PlayIcon className="w-6 h-6 fill-current ml-0.5" />
          </div>
        </div>

        {/* Top Badges: Rating & Watchlist Bookmark */}
        <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between pointer-events-none">
          {typeof vote_average === "number" && vote_average > 0 ? (
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-amber-500/30 text-amber-400 text-[11px] font-bold shadow-md">
              <StarIcon className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{vote_average.toFixed(1)}</span>
            </div>
          ) : (
            <div />
          )}

          <button
            onClick={handleBookmarkToggle}
            className={`pointer-events-auto p-1.5 rounded-full backdrop-blur-md border transition-all duration-200 cursor-pointer ${
              bookmarked
                ? "bg-rose-600 border-rose-500 text-white shadow-lg shadow-rose-600/50 scale-110"
                : "bg-slate-950/60 border-slate-700/60 text-slate-300 hover:text-white hover:bg-slate-900/90 hover:scale-110"
            }`}
            title={bookmarked ? "Remove from Watchlist" : "Add to Watchlist"}
          >
            <HeartIcon
              className={`w-3.5 h-3.5 ${
                bookmarked ? "fill-current" : ""
              }`}
            />
          </button>
        </div>

        {/* Media Tag Pill */}
        <div className="absolute bottom-2.5 left-2.5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="px-2 py-0.5 rounded-md bg-slate-900/90 backdrop-blur-md text-[10px] uppercase tracking-wider font-semibold text-slate-300 border border-slate-700/60">
            {isMovie ? "Movie" : "TV Series"}
          </span>
        </div>
      </div>

      {/* Title & Metadata */}
      {title && (
        <div className="px-0.5 space-y-0.5">
          <h4 className="font-semibold text-sm text-slate-200 group-hover:text-rose-400 transition-colors line-clamp-1">
            {title}
          </h4>
          <div className="flex items-center gap-2 text-[12px] text-slate-400 font-medium">
            {year && <span>{year}</span>}
          </div>
        </div>
      )}
    </div>
  );
}

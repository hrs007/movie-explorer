import { useState } from "react";
import { useNavigate } from "react-router";
import { XIcon, SparklesIcon, StarIcon, RotateCwIcon } from "lucide-react";
import { getPopularMovies, getTopRatedMovies, baseImageUrl } from "../api/api";
import type { listArray } from "../types/movieCollection";

interface SurpriseMeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SurpriseMeModal({
  isOpen,
  onClose,
}: SurpriseMeModalProps) {
  const navigate = useNavigate();
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<listArray | null>(null);

  if (!isOpen) return null;

  const handleSpin = async () => {
    setIsSpinning(true);
    setSelectedMovie(null);

    try {
      // Fetch popular or top rated movies
      const data = Math.random() > 0.5 ? await getPopularMovies() : await getTopRatedMovies();
      const results: listArray[] = data.results || [];

      // Simulate wheel spin delay
      setTimeout(() => {
        if (results.length > 0) {
          const randomIndex = Math.floor(Math.random() * results.length);
          setSelectedMovie(results[randomIndex]);
        }
        setIsSpinning(false);
      }, 1200);
    } catch {
      setIsSpinning(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl p-6 md:p-8 space-y-6 text-center">
        {/* Header */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
        >
          <XIcon className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-rose-600/30">
            <SparklesIcon className="w-6 h-6 animate-pulse" />
          </div>
          <h3 className="text-xl font-extrabold text-white tracking-tight">
            Surprise Me Picker
          </h3>
          <p className="text-xs text-slate-400">
            Can't decide what to watch? Spin the wheel to get an instant recommendation!
          </p>
        </div>

        {/* Display Picked Movie or Spin Wheel Button */}
        {selectedMovie ? (
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 animate-in zoom-in-95 duration-300">
            <div className="relative w-36 h-52 mx-auto rounded-xl overflow-hidden shadow-xl border border-slate-700/60 bg-slate-900">
              {selectedMovie.poster_path ? (
                <img
                  src={`${baseImageUrl}/w500/${selectedMovie.poster_path}`}
                  alt={selectedMovie.title || selectedMovie.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-600">
                  <SparklesIcon className="w-8 h-8" />
                </div>
              )}

              {selectedMovie.vote_average > 0 && (
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-slate-950/80 backdrop-blur-md text-amber-400 text-[10px] font-bold flex items-center gap-1 border border-amber-500/30">
                  <StarIcon className="w-3 h-3 fill-amber-400 text-amber-400" />
                  {selectedMovie.vote_average.toFixed(1)}
                </div>
              )}
            </div>

            <div className="space-y-1">
              <h4 className="text-base font-bold text-white">
                {selectedMovie.title || selectedMovie.name}
              </h4>
              <p className="text-xs text-slate-400 line-clamp-2">
                {selectedMovie.overview}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => {
                  onClose();
                  navigate(`/movies/${selectedMovie.id}`);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg transition-all cursor-pointer"
              >
                View Movie Details
              </button>
              <button
                onClick={handleSpin}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                title="Spin Again"
              >
                <RotateCwIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="py-8 space-y-6">
            <div className={`w-28 h-28 rounded-full border-4 border-dashed border-rose-500/50 flex items-center justify-center mx-auto transition-transform ${isSpinning ? "animate-spin" : ""}`}>
              <RotateCwIcon className="w-12 h-12 text-rose-500" />
            </div>

            <button
              onClick={handleSpin}
              disabled={isSpinning}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-bold text-sm shadow-xl shadow-rose-600/30 transition-all cursor-pointer disabled:opacity-50"
            >
              {isSpinning ? "Spinning Wheel..." : "🎲 Spin for a Recommendation"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

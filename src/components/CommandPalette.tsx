import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import {
  SearchIcon,
  HomeIcon,
  ClapperboardIcon,
  TvMinimalIcon,
  CompassIcon,
  SparklesIcon,
  HeartIcon,
  ListPlusIcon,
  PaletteIcon,
  XIcon,
  FilmIcon,
  StarIcon,
} from "lucide-react";
import { searchMulti, baseImageUrl } from "../api/api";
import { useThemeStore, ACCENT_CONFIG, type ThemeAccent } from "../store/useThemeStore";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSurpriseMe: () => void;
}

interface SearchResult {
  id: number;
  title?: string;
  name?: string;
  media_type: "movie" | "tv";
  poster_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onOpenSurpriseMe,
}: CommandPaletteProps) {
  const navigate = useNavigate();
  const { accent, setAccent } = useThemeStore();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      try {
        const data = await searchMulti(query);
        const filtered = (data.results || []).filter(
          (item: SearchResult) =>
            item.media_type === "movie" || item.media_type === "tv"
        );
        setResults(filtered.slice(0, 6));
      } catch {
        setResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  const quickNav = [
    { label: "Home Page", path: "/", icon: <HomeIcon className="w-4 h-4 text-rose-500" /> },
    { label: "Browse Movies", path: "/movies", icon: <ClapperboardIcon className="w-4 h-4 text-indigo-400" /> },
    { label: "Browse TV Series", path: "/tv-shows", icon: <TvMinimalIcon className="w-4 h-4 text-emerald-400" /> },
    { label: "Advanced Discover Hub", path: "/discover", icon: <CompassIcon className="w-4 h-4 text-amber-400" /> },
    { label: "My Watchlist", path: "/watchlist", icon: <HeartIcon className="w-4 h-4 text-rose-400" /> },
    { label: "Custom Playlists", path: "/playlists", icon: <ListPlusIcon className="w-4 h-4 text-sky-400" /> },
  ];

  const handleNavigate = (path: string) => {
    onClose();
    navigate(path);
  };

  const handleSelectResult = (result: SearchResult) => {
    onClose();
    if (result.media_type === "movie") {
      navigate(`/movies/${result.id}`);
    } else {
      navigate(`/tv-shows/${result.id}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-slate-900/95 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Search Input Bar */}
        <div className="flex items-center px-5 py-4 border-b border-slate-800 gap-3">
          <SearchIcon className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a title or action... (e.g., Inception, Sci-Fi)"
            className="w-full bg-transparent text-sm md:text-base text-white placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
          >
            <XIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Command Body */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-5">
          {/* Live Search Results */}
          {query.trim() !== "" && (
            <div className="space-y-2">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
                Search Results ({results.length})
              </h4>
              {isSearching ? (
                <div className="p-4 text-center text-xs text-slate-400">
                  Searching TMDB catalog...
                </div>
              ) : results.length > 0 ? (
                <div className="space-y-1">
                  {results.map((item) => (
                    <div
                      key={`${item.media_type}-${item.id}`}
                      onClick={() => handleSelectResult(item)}
                      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-800/80 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-12 rounded bg-slate-800 overflow-hidden shrink-0">
                          {item.poster_path ? (
                            <img
                              src={`${baseImageUrl}/w92/${item.poster_path}`}
                              alt={item.title || item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-600">
                              <FilmIcon className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <h5 className="text-xs font-bold text-white truncate">
                            {item.title || item.name}
                          </h5>
                          <span className="text-[10px] text-rose-400 uppercase font-semibold">
                            {item.media_type === "movie" ? "Movie" : "TV Series"}
                          </span>
                        </div>
                      </div>

                      {item.vote_average && item.vote_average > 0 && (
                        <div className="flex items-center gap-1 text-xs text-amber-400 font-bold px-2 py-1 rounded bg-slate-800/60">
                          <StarIcon className="w-3 h-3 fill-amber-400 text-amber-400" />
                          {item.vote_average.toFixed(1)}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-xs text-slate-400">
                  No movies or shows found.
                </div>
              )}
            </div>
          )}

          {/* Quick Actions */}
          <div className="space-y-2">
            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
              Interactive Actions
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={() => {
                  onClose();
                  onOpenSurpriseMe();
                }}
                className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-rose-950/40 to-slate-900 border border-rose-800/40 hover:border-rose-600/60 text-left transition-all cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-lg bg-rose-600/20 text-rose-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <SparklesIcon className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white">Surprise Me Wheel</h5>
                  <p className="text-[10px] text-slate-400">Spin for a random movie pick</p>
                </div>
              </button>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <PaletteIcon className="w-4 h-4 text-amber-400" /> Theme Accent
                </div>
                <div className="flex items-center gap-1.5">
                  {(Object.keys(ACCENT_CONFIG) as ThemeAccent[]).map((key) => (
                    <button
                      key={key}
                      onClick={() => setAccent(key)}
                      className={`w-6 h-6 rounded-full transition-transform cursor-pointer border ${
                        accent === key ? "scale-125 border-white shadow-lg" : "border-transparent hover:scale-110"
                      }`}
                      style={{ backgroundColor: ACCENT_CONFIG[key].hex }}
                      title={ACCENT_CONFIG[key].name}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-2">
            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
              Navigation
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {quickNav.map((nav) => (
                <button
                  key={nav.path}
                  onClick={() => handleNavigate(nav.path)}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800/80 text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer"
                >
                  {nav.icon}
                  <span className="truncate">{nav.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="px-5 py-2.5 border-t border-slate-800 bg-slate-950/60 text-[10px] text-slate-500 flex items-center justify-between">
          <span>Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">Esc</kbd> to exit</span>
          <span>Movie Explorer Command Palette</span>
        </div>
      </div>
    </div>
  );
}

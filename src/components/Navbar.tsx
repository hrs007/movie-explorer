import { useState, useEffect, useRef } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router";
import {
  FilmIcon,
  HomeIcon,
  ClapperboardIcon,
  TvMinimalIcon,
  TrendingUpIcon,
  StarIcon,
  ScrollTextIcon,
  HeartIcon,
  SearchIcon,
  XIcon,
  MenuIcon,
  ChevronRightIcon,
  CompassIcon,
  SparklesIcon,
  ListPlusIcon,
  CommandIcon,
} from "lucide-react";
import { searchMulti, baseImageUrl } from "../api/api";
import { useWatchlistStore } from "../store/useWatchlistStore";
import CommandPalette from "./CommandPalette";
import SurpriseMeModal from "./SurpriseMeModal";

interface SearchResult {
  id: number;
  title?: string;
  name?: string;
  media_type: "movie" | "tv" | "person";
  poster_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
}

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const watchlistItems = useWatchlistStore((state) => state.items);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [surpriseMeOpen, setSurpriseMeOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);

  // Keyboard shortcut listener (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Live search debounce
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      try {
        const data = await searchMulti(searchQuery);
        const filtered = (data.results || []).filter(
          (item: SearchResult) => item.media_type === "movie" || item.media_type === "tv"
        );
        setSearchResults(filtered.slice(0, 7));
      } catch {
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Close search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu on page change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [location.pathname]);

  const handleSelectResult = (result: SearchResult) => {
    setSearchQuery("");
    setIsSearchOpen(false);
    if (result.media_type === "movie") {
      navigate(`/movies/${result.id}`);
    } else if (result.media_type === "tv") {
      navigate(`/tv-shows/${result.id}`);
    }
  };

  const navLinks = [
    { to: "/", label: "Home", icon: <HomeIcon className="w-4 h-4" /> },
    { to: "/movies", label: "Movies", icon: <ClapperboardIcon className="w-4 h-4" /> },
    { to: "/tv-shows", label: "TV Shows", icon: <TvMinimalIcon className="w-4 h-4" /> },
    { to: "/discover", label: "Discover", icon: <CompassIcon className="w-4 h-4 text-amber-400" /> },
    { to: "/trending", label: "Trending", icon: <TrendingUpIcon className="w-4 h-4" /> },
    { to: "/top-rated", label: "Top Rated", icon: <StarIcon className="w-4 h-4" /> },
    { to: "/upcoming", label: "Upcoming", icon: <ScrollTextIcon className="w-4 h-4" /> },
  ];

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 glass-nav h-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-full flex items-center justify-between gap-3">
          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-600/30 group-hover:scale-105 transition-transform">
              <FilmIcon className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-lg md:text-xl text-white tracking-tight group-hover:text-rose-400 transition-colors hidden sm:inline">
              MOVIE <span className="text-rose-500 font-normal">EXPLORER</span>
            </span>
          </NavLink>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-rose-600 text-white shadow-md shadow-rose-600/40"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                  }`
                }
              >
                {link.icon}
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Search Bar & Actions */}
          <div className="flex items-center gap-2.5">
            {/* Live Search Bar */}
            <div ref={searchRef} className="relative">
              <div className="relative flex items-center">
                <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchOpen(true);
                  }}
                  onFocus={() => setIsSearchOpen(true)}
                  placeholder="Search titles..."
                  className="w-32 sm:w-44 md:w-56 pl-9 pr-14 py-2 rounded-full bg-slate-900/80 border border-slate-800 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-rose-500 transition-all"
                />
                
                {/* Cmd+K trigger tag */}
                <button
                  onClick={() => setCommandPaletteOpen(true)}
                  className="hidden md:flex items-center gap-0.5 absolute right-2.5 px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400 border border-slate-700/60 cursor-pointer hover:text-white"
                  title="Open Command Palette (Cmd+K)"
                >
                  <CommandIcon className="w-3 h-3" /> K
                </button>
              </div>

              {/* Search Dropdown Results */}
              {isSearchOpen && searchQuery.trim() && (
                <div className="absolute right-0 top-full mt-2 w-80 md:w-96 bg-slate-900/95 border border-slate-800 rounded-2xl shadow-2xl backdrop-blur-xl overflow-hidden z-50">
                  {isSearching ? (
                    <div className="p-4 text-center text-xs text-slate-400">
                      Searching...
                    </div>
                  ) : searchResults.length > 0 ? (
                    <div className="divide-y divide-slate-800/60 max-h-96 overflow-y-auto">
                      {searchResults.map((result) => (
                        <div
                          key={`${result.media_type}-${result.id}`}
                          onClick={() => handleSelectResult(result)}
                          className="flex items-center gap-3 p-3 hover:bg-slate-800/70 transition-colors cursor-pointer"
                        >
                          <div className="w-10 h-14 rounded-md overflow-hidden bg-slate-800 shrink-0">
                            {result.poster_path ? (
                              <img
                                src={`${baseImageUrl}/w92/${result.poster_path}`}
                                alt={result.title || result.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-600">
                                <FilmIcon className="w-4 h-4" />
                              </div>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <h5 className="text-xs font-semibold text-white truncate">
                              {result.title || result.name}
                            </h5>
                            <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-400">
                              <span className="uppercase font-bold text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-rose-400 border border-slate-700">
                                {result.media_type === "movie" ? "Movie" : "TV"}
                              </span>
                              {(result.release_date || result.first_air_date) && (
                                <span>
                                  {new Date(
                                    result.release_date || result.first_air_date || ""
                                  ).getFullYear()}
                                </span>
                              )}
                              {result.vote_average && result.vote_average > 0 && (
                                <span className="flex items-center gap-0.5 text-amber-400 font-bold">
                                  <StarIcon className="w-3 h-3 fill-amber-400 text-amber-400" />
                                  {result.vote_average.toFixed(1)}
                                </span>
                              )}
                            </div>
                          </div>

                          <ChevronRightIcon className="w-4 h-4 text-slate-500 shrink-0" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-xs text-slate-400">
                      No titles found matching "{searchQuery}"
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Surprise Me Wheel Button */}
            <button
              onClick={() => setSurpriseMeOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-full bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-amber-400 text-xs font-bold transition-all cursor-pointer shadow-sm"
              title="Surprise Me Recommendation Picker"
            >
              <SparklesIcon className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Surprise Me</span>
            </button>

            {/* Custom Playlists Button */}
            <NavLink
              to="/playlists"
              className={({ isActive }) =>
                `p-2 rounded-full border text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-sky-600 border-sky-500 text-white shadow-md shadow-sky-600/40"
                    : "bg-slate-900/80 border-slate-800 text-slate-300 hover:text-white"
                }`
              }
              title="Custom Playlists"
            >
              <ListPlusIcon className="w-4 h-4 text-sky-400" />
            </NavLink>

            {/* Watchlist Button */}
            <NavLink
              to="/watchlist"
              className={({ isActive }) =>
                `relative flex items-center gap-1.5 px-3 py-2 rounded-full border text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-rose-600 border-rose-500 text-white shadow-md shadow-rose-600/40"
                    : "bg-slate-900/80 border-slate-800 text-slate-300 hover:text-white"
                }`
              }
              title="View Watchlist"
            >
              <HeartIcon className="w-4 h-4 text-rose-500 fill-rose-500/30" />
              {watchlistItems.length > 0 && (
                <span className="flex items-center justify-center min-w-[18px] h-4.5 px-1 rounded-full bg-rose-600 text-white text-[10px] font-bold">
                  {watchlistItems.length}
                </span>
              )}
            </NavLink>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="xl:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? (
                <XIcon className="w-5 h-5" />
              ) : (
                <MenuIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="xl:hidden bg-slate-950/95 border-b border-slate-800 px-4 py-4 space-y-2 backdrop-blur-xl animate-in slide-in-from-top duration-200">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-rose-600 text-white"
                      : "text-slate-300 hover:bg-slate-900"
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  {link.icon}
                  <span>{link.label}</span>
                </div>
                <ChevronRightIcon className="w-4 h-4 opacity-60" />
              </NavLink>
            ))}

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setSurpriseMeOpen(true);
              }}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-slate-900 text-amber-400 text-sm font-bold border border-slate-800"
            >
              <div className="flex items-center gap-3">
                <SparklesIcon className="w-4 h-4" />
                <span>Surprise Me Picker</span>
              </div>
              <ChevronRightIcon className="w-4 h-4 opacity-60" />
            </button>
          </div>
        )}
      </header>

      {/* Main Content Container */}
      <main className="pt-24 min-h-screen px-4 md:px-8 max-w-7xl mx-auto">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-800/80 bg-slate-950/60 py-8 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <FilmIcon className="w-4 h-4 text-rose-500" />
            <span className="font-bold text-slate-300">Movie Explorer Pro</span>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>
          <p className="text-slate-500">
            Next-Level Cinematic Streaming Platform
          </p>
        </div>
      </footer>

      {/* Command Palette Overlay */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenSurpriseMe={() => setSurpriseMeOpen(true)}
      />

      {/* Surprise Me Wheel Modal */}
      <SurpriseMeModal
        isOpen={surpriseMeOpen}
        onClose={() => setSurpriseMeOpen(false)}
      />
    </>
  );
}

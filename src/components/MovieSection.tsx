import { useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import MovieCard from "./MovieCard";
import SkeletonCard from "./SkeletonCard";

export interface MovieSectionProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  items?: Array<{
    id: number;
    poster_path: string | null;
    backdrop_path?: string | null;
    title?: string;
    name?: string;
    vote_average?: number;
    release_date?: string;
    first_air_date?: string;
  }>;
  isMovie: boolean;
  isLoading?: boolean;
}

export default function MovieSection({
  title,
  subtitle,
  icon,
  items,
  isMovie,
  isLoading,
}: MovieSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const scrollAmount = clientWidth * 0.75;
    scrollRef.current.scrollTo({
      left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="space-y-4 my-8">
      {/* Section Header */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          {icon && (
            <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500">
              {icon}
            </div>
          )}
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-slate-400 font-normal">{subtitle}</p>
            )}
          </div>
        </div>

        {/* Scroll Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800/80 transition-all cursor-pointer shadow-sm active:scale-95"
            aria-label="Scroll Left"
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800/80 transition-all cursor-pointer shadow-sm active:scale-95"
            aria-label="Scroll Right"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div
        ref={scrollRef}
        className="flex items-center gap-4 md:gap-5 overflow-x-auto no-scrollbar py-2 scroll-smooth"
      >
        {isLoading
          ? Array.from({ length: 7 }).map((_, idx) => <SkeletonCard key={idx} />)
          : items && items.length > 0
          ? items.map((item) => (
              <MovieCard
                key={item.id}
                id={item.id}
                poster_path={item.poster_path}
                backdrop_path={item.backdrop_path}
                isMovie={isMovie}
                title={item.title || item.name}
                vote_average={item.vote_average}
                release_date={item.release_date || item.first_air_date}
              />
            ))
          : (
            <div className="py-8 text-center text-slate-500 text-sm w-full">
              No items available in this section.
            </div>
          )}
      </div>
    </section>
  );
}

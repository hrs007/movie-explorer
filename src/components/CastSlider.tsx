import { useState, useRef } from "react";
import { UserIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { baseImageUrl } from "../api/api";
import ActorModal from "./ActorModal";

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

interface CastSliderProps {
  cast: CastMember[];
}

export default function CastSlider({ cast }: CastSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedActorId, setSelectedActorId] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  if (!cast || cast.length === 0) return null;

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const scrollAmount = clientWidth * 0.75;
    scrollRef.current.scrollTo({
      left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
      behavior: "smooth",
    });
  };

  const handleActorClick = (id: number) => {
    setSelectedActorId(id);
    setModalOpen(true);
  };

  return (
    <>
      <div className="space-y-4 my-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserIcon className="w-5 h-5 text-rose-500" />
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
              Featured Cast ({cast.length})
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors cursor-pointer"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors cursor-pointer"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex items-center gap-4 overflow-x-auto no-scrollbar py-2 scroll-smooth"
        >
          {cast.slice(0, 15).map((actor) => (
            <div
              key={actor.id}
              onClick={() => handleActorClick(actor.id)}
              className="group shrink-0 w-28 md:w-32 cursor-pointer text-center space-y-2 transition-transform hover:-translate-y-1"
            >
              <div className="w-24 h-24 md:w-28 md:h-28 mx-auto rounded-full overflow-hidden bg-slate-800 border-2 border-slate-800 group-hover:border-rose-500/80 transition-all shadow-md">
                {actor.profile_path ? (
                  <img
                    src={`${baseImageUrl}/w185/${actor.profile_path}`}
                    alt={actor.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-600">
                    <UserIcon className="w-10 h-10" />
                  </div>
                )}
              </div>

              <div>
                <h5 className="text-xs font-bold text-slate-200 group-hover:text-rose-400 transition-colors line-clamp-1">
                  {actor.name}
                </h5>
                <p className="text-[10px] text-slate-400 line-clamp-1">
                  {actor.character}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ActorModal
        personId={selectedActorId}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}

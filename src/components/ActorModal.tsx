import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { XIcon, UserIcon, CalendarIcon, MapPinIcon, FilmIcon } from "lucide-react";
import { baseImageUrl, getPersonDetails, getPersonCredits } from "../api/api";

interface ActorModalProps {
  personId: number | null;
  isOpen: boolean;
  onClose: () => void;
}

interface PersonDetails {
  id: number;
  name: string;
  biography?: string;
  birthday?: string;
  place_of_birth?: string;
  profile_path?: string | null;
  known_for_department?: string;
}

interface CreditItem {
  id: number;
  title?: string;
  name?: string;
  poster_path?: string | null;
  media_type: "movie" | "tv";
  vote_average?: number;
  character?: string;
  release_date?: string;
  first_air_date?: string;
}

export default function ActorModal({
  personId,
  isOpen,
  onClose,
}: ActorModalProps) {
  const navigate = useNavigate();
  const [details, setDetails] = useState<PersonDetails | null>(null);
  const [credits, setCredits] = useState<CreditItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!personId || !isOpen) return;

    setIsLoading(true);
    async function loadData() {
      try {
        const pDetails = await getPersonDetails(personId!);
        const pCredits = await getPersonCredits(personId!);
        setDetails(pDetails);

        const castItems = (pCredits.cast || []).filter(
          (c: CreditItem) => c.poster_path
        );
        // Sort by popularity / vote average
        castItems.sort(
          (a: CreditItem, b: CreditItem) =>
            (b.vote_average || 0) - (a.vote_average || 0)
        );
        setCredits(castItems.slice(0, 12));
      } catch {
        setDetails(null);
        setCredits([]);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [personId, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl max-h-[85vh] bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-slate-950/80 shrink-0">
          <div className="flex items-center gap-2">
            <UserIcon className="w-5 h-5 text-rose-500" />
            <h3 className="font-bold text-lg text-white">Actor Profile & Career</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        {isLoading ? (
          <div className="py-20 text-center space-y-4">
            <div className="w-10 h-10 rounded-full border-4 border-rose-600 border-t-transparent animate-spin mx-auto" />
            <p className="text-slate-400 text-xs">Loading actor details...</p>
          </div>
        ) : details ? (
          <div className="overflow-y-auto p-6 space-y-8">
            {/* Actor Bio Header */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-32 h-44 rounded-2xl overflow-hidden bg-slate-800 shrink-0 shadow-lg border border-slate-700/60 mx-auto md:mx-0">
                {details.profile_path ? (
                  <img
                    src={`${baseImageUrl}/w342/${details.profile_path}`}
                    alt={details.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-600">
                    <UserIcon className="w-12 h-12" />
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-3 text-slate-200">
                <div className="space-y-1">
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                    {details.name}
                  </h2>
                  {details.known_for_department && (
                    <span className="inline-block px-2.5 py-0.5 rounded bg-rose-950/60 border border-rose-800/60 text-rose-300 text-[11px] font-semibold">
                      Known for {details.known_for_department}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-medium">
                  {details.birthday && (
                    <div className="flex items-center gap-1">
                      <CalendarIcon className="w-3.5 h-3.5 text-slate-500" />
                      <span>Born {details.birthday}</span>
                    </div>
                  )}
                  {details.place_of_birth && (
                    <div className="flex items-center gap-1">
                      <MapPinIcon className="w-3.5 h-3.5 text-slate-500" />
                      <span>{details.place_of_birth}</span>
                    </div>
                  )}
                </div>

                {details.biography && (
                  <p className="text-xs md:text-sm text-slate-300 line-clamp-5 leading-relaxed">
                    {details.biography}
                  </p>
                )}
              </div>
            </div>

            {/* Known For Filmography */}
            {credits.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <FilmIcon className="w-4 h-4 text-rose-500" /> Known For ({credits.length})
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {credits.map((item) => (
                    <div
                      key={`${item.media_type}-${item.id}`}
                      onClick={() => {
                        onClose();
                        if (item.media_type === "movie") {
                          navigate(`/movies/${item.id}`);
                        } else {
                          navigate(`/tv-shows/${item.id}`);
                        }
                      }}
                      className="group cursor-pointer space-y-1.5"
                    >
                      <div className="aspect-[2/3] rounded-xl overflow-hidden bg-slate-800 border border-slate-800 group-hover:border-rose-500/60 transition-all duration-200 shadow-md">
                        {item.poster_path ? (
                          <img
                            src={`${baseImageUrl}/w185/${item.poster_path}`}
                            alt={item.title || item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-600">
                            <FilmIcon className="w-6 h-6" />
                          </div>
                        )}
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-slate-200 group-hover:text-rose-400 transition-colors line-clamp-1">
                          {item.title || item.name}
                        </h5>
                        {item.character && (
                          <p className="text-[10px] text-slate-400 truncate">
                            as {item.character}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="py-20 text-center text-slate-400 text-sm">
            Actor details unavailable.
          </div>
        )}
      </div>
    </div>
  );
}

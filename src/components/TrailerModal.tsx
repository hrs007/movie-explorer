import { XIcon, FilmIcon } from "lucide-react";

interface TrailerModalProps {
  videoKey: string | null;
  title: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function TrailerModal({
  videoKey,
  title,
  isOpen,
  onClose,
}: TrailerModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-slate-950/50">
          <div className="flex items-center gap-2">
            <FilmIcon className="w-5 h-5 text-rose-500" />
            <h3 className="font-semibold text-lg text-white truncate max-w-md">
              {title} - Official Trailer
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close trailer"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Video Frame */}
        <div className="relative w-full aspect-video bg-black flex items-center justify-center">
          {videoKey ? (
            <iframe
              className="w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${videoKey}?autoplay=1&rel=0`}
              title={`${title} Trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="text-center p-8 space-y-4">
              <p className="text-slate-400 text-lg">
                No official trailer preview available directly for "{title}".
              </p>
              <a
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                  title + " official trailer"
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-medium transition-all shadow-lg shadow-rose-600/30"
              >
                Search Trailer on YouTube
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { StarIcon, MessageSquareIcon, UserIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useUserReviewsStore } from "../store/useUserReviewsStore";
import { useToastStore } from "../store/useToastStore";

export interface TMDBReview {
  id: string;
  author: string;
  content: string;
  created_at: string;
  author_details?: {
    rating?: number;
    avatar_path?: string | null;
  };
}

interface ReviewsSectionProps {
  mediaId: number;
  isMovie: boolean;
  tmdbReviews: TMDBReview[];
}

export default function ReviewsSection({
  mediaId,
  isMovie,
  tmdbReviews,
}: ReviewsSectionProps) {
  const { addToast } = useToastStore();
  const { getReviewsForMedia, addReview, deleteReview } = useUserReviewsStore();

  const userReviews = getReviewsForMedia(mediaId, isMovie);

  const [isWriting, setIsWriting] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [rating, setRating] = useState<number>(8);
  const [content, setContent] = useState("");

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !content.trim()) return;

    addReview({
      mediaId,
      isMovie,
      author: authorName.trim(),
      rating,
      content: content.trim(),
    });

    addToast({
      title: "Review Published!",
      description: "Your review has been added to the community page.",
      type: "success",
    });

    setAuthorName("");
    setContent("");
    setIsWriting(false);
  };

  return (
    <div className="space-y-6 my-8 pt-6 border-t border-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <MessageSquareIcon className="w-5 h-5 text-rose-500" />
          <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
            User Reviews & Ratings ({userReviews.length + tmdbReviews.length})
          </h3>
        </div>

        <button
          onClick={() => setIsWriting((prev) => !prev)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <PlusIcon className="w-4 h-4" /> {isWriting ? "Cancel Review" : "Write a Review"}
        </button>
      </div>

      {/* Review Form */}
      {isWriting && (
        <form
          onSubmit={handleSubmitReview}
          className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 animate-in fade-in duration-200"
        >
          <h4 className="text-sm font-bold text-white">Write Your Review</h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Your Name
              </label>
              <input
                type="text"
                required
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. CinemaFan99"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Rating (1 - 10 ⭐)
              </label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-rose-500"
              >
                {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((num) => (
                  <option key={num} value={num}>
                    ⭐ {num} / 10
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              Review Comments
            </label>
            <textarea
              required
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What did you think of the plot, direction, acting, or visual effects?"
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            Post Review
          </button>
        </form>
      )}

      {/* User Submitted Local Reviews */}
      {userReviews.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider">
            Your Local Community Reviews
          </h4>
          <div className="space-y-3">
            {userReviews.map((rev) => (
              <div
                key={rev.id}
                className="p-4 rounded-2xl bg-slate-900/90 border border-rose-900/30 space-y-2 relative"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-rose-600/20 text-rose-400 flex items-center justify-center font-bold text-xs">
                      {rev.author[0]?.toUpperCase()}
                    </div>
                    <span className="text-xs font-bold text-white">{rev.author}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-400 px-2 py-0.5 rounded bg-slate-950 border border-amber-500/20">
                      <StarIcon className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {rev.rating} / 10
                    </div>

                    <button
                      onClick={() => deleteReview(rev.id)}
                      className="text-slate-500 hover:text-rose-400 cursor-pointer"
                      title="Delete review"
                    >
                      <Trash2Icon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{rev.content}</p>
                <span className="text-[10px] text-slate-500 block">
                  Posted {new Date(rev.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TMDB Reviews */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          TMDB Community Reviews
        </h4>

        {tmdbReviews.length > 0 ? (
          <div className="space-y-3">
            {tmdbReviews.slice(0, 4).map((rev) => (
              <div
                key={rev.id}
                className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center font-bold text-xs">
                      <UserIcon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-bold text-white">{rev.author}</span>
                  </div>

                  {rev.author_details?.rating && (
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-400 px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                      <StarIcon className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {rev.author_details.rating} / 10
                    </div>
                  )}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed line-clamp-4">
                  {rev.content}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500 italic">
            No community reviews available yet. Be the first to write a review!
          </p>
        )}
      </div>
    </div>
  );
}

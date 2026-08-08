import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface UserReview {
  id: string;
  mediaId: number;
  isMovie: boolean;
  author: string;
  rating: number; // 1-10
  content: string;
  createdAt: number;
}

interface UserReviewsState {
  reviews: UserReview[];
  addReview: (review: Omit<UserReview, "id" | "createdAt">) => void;
  deleteReview: (id: string) => void;
  getReviewsForMedia: (mediaId: number, isMovie: boolean) => UserReview[];
}

export const useUserReviewsStore = create<UserReviewsState>()(
  persist(
    (set, get) => ({
      reviews: [
        {
          id: "rev-sample-1",
          mediaId: 550, // Fight Club
          isMovie: true,
          author: "Alex Rivers",
          rating: 10,
          content: "Absolute masterpiece! Unparalleled cinematography, mind-bending twists, and iconic performances.",
          createdAt: Date.now() - 86400000 * 3,
        },
      ],

      addReview: (review) => {
        const id = "rev-" + Math.random().toString(36).substring(2, 9);
        const newReview: UserReview = {
          ...review,
          id,
          createdAt: Date.now(),
        };

        set((state) => ({
          reviews: [newReview, ...state.reviews],
        }));
      },

      deleteReview: (id) => {
        set((state) => ({
          reviews: state.reviews.filter((r) => r.id !== id),
        }));
      },

      getReviewsForMedia: (mediaId, isMovie) => {
        return get().reviews.filter(
          (r) => r.mediaId === mediaId && r.isMovie === isMovie
        );
      },
    }),
    {
      name: "movie-explorer-user-reviews",
    }
  )
);

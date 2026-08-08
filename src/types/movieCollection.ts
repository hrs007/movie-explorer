export type ApiResponse = {
  page: number;
  results: Array<listArray>;
  totalPages: number;
  totalResults: number;
};

export type listArray = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: Array<number>;
  id: number;
  title?: string;
  name?: string;
  original_language: string;
  original_title?: string;
  original_name?: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date?: string;
  first_air_date?: string;
  media_type?: string;
  softcore?: boolean;
  video?: boolean;
  vote_average: number;
  vote_count: number;
};
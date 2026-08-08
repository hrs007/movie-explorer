import { apiClient } from "./apiClient";

const baseUrl = "https://api.themoviedb.org/3";
export const baseImageUrl = "https://image.tmdb.org/t/p/";
const apiLinks = {
  popularMovies: baseUrl + "/movie/popular",
  upcomingMovies: baseUrl + "/movie/upcoming",
  topRatedMovies: baseUrl + "/movie/top_rated",
  nowPlayingMovies: baseUrl + "/movie/now_playing",

  movieDetails: baseUrl + "/movie/",

  popularShows: baseUrl + "/tv/popular",
  topRatedShows: baseUrl + "/tv/top_rated",
  onTheAirShows: baseUrl + "/tv/on_the_air",
  airingTodayShows: baseUrl + "/tv/airing_today",

  tvShowDetails: baseUrl + "/tv/",
  searchMulti: baseUrl + "/search/multi",
  movieGenres: baseUrl + "/genre/movie/list",
  tvGenres: baseUrl + "/genre/tv/list",
  discoverMovie: baseUrl + "/discover/movie",
  discoverTv: baseUrl + "/discover/tv",
};

export const bearerToken = "add your access token from tmdb here"

export async function getPopularMovies() {
  const res = await apiClient.get(apiLinks.popularMovies);
  return res.data;
}
export async function getUpcomingMovies() {
  const res = await apiClient.get(apiLinks.upcomingMovies);
  return res.data;
}
export async function getTopRatedMovies() {
  const res = await apiClient.get(apiLinks.topRatedMovies);
  return res.data;
}
export async function getNowPlayingMovies() {
  const res = await apiClient.get(apiLinks.nowPlayingMovies);
  return res.data;
}

export async function getMovieDetails(id: string | number) {
  const res = await apiClient.get(apiLinks.movieDetails + id);
  return res.data;
}

export async function getAiringTodayShows() {
  const res = await apiClient.get(apiLinks.airingTodayShows);
  return res.data;
}
export async function getOnTheAirShows() {
  const res = await apiClient.get(apiLinks.onTheAirShows);
  return res.data;
}
export async function getPopularShows() {
  const res = await apiClient.get(apiLinks.popularShows);
  return res.data;
}
export async function getTopRatedShows() {
  const res = await apiClient.get(apiLinks.topRatedShows);
  return res.data;
}

export async function getTvShowDetails(id: string | number) {
  const res = await apiClient.get(apiLinks.tvShowDetails + id);
  return res.data;
}

export async function searchMulti(query: string) {
  if (!query.trim()) return { results: [] };
  const res = await apiClient.get(apiLinks.searchMulti, {
    params: { query },
  });
  return res.data;
}

export async function getMovieVideos(id: string | number) {
  try {
    const res = await apiClient.get(`${baseUrl}/movie/${id}/videos`);
    return res.data;
  } catch {
    return { results: [] };
  }
}

export async function getTvVideos(id: string | number) {
  try {
    const res = await apiClient.get(`${baseUrl}/tv/${id}/videos`);
    return res.data;
  } catch {
    return { results: [] };
  }
}

export async function getSimilarMovies(id: string | number) {
  try {
    const res = await apiClient.get(`${baseUrl}/movie/${id}/similar`);
    return res.data;
  } catch {
    return { results: [] };
  }
}

export async function getSimilarTvShows(id: string | number) {
  try {
    const res = await apiClient.get(`${baseUrl}/tv/${id}/similar`);
    return res.data;
  } catch {
    return { results: [] };
  }
}

// Next-Level API Endpoints
export async function getMovieCredits(id: string | number) {
  try {
    const res = await apiClient.get(`${baseUrl}/movie/${id}/credits`);
    return res.data;
  } catch {
    return { cast: [], crew: [] };
  }
}

export async function getTvCredits(id: string | number) {
  try {
    const res = await apiClient.get(`${baseUrl}/tv/${id}/credits`);
    return res.data;
  } catch {
    return { cast: [], crew: [] };
  }
}

export async function getMovieReviews(id: string | number) {
  try {
    const res = await apiClient.get(`${baseUrl}/movie/${id}/reviews`);
    return res.data;
  } catch {
    return { results: [] };
  }
}

export async function getTvReviews(id: string | number) {
  try {
    const res = await apiClient.get(`${baseUrl}/tv/${id}/reviews`);
    return res.data;
  } catch {
    return { results: [] };
  }
}

export async function getPersonDetails(id: string | number) {
  try {
    const res = await apiClient.get(`${baseUrl}/person/${id}`);
    return res.data;
  } catch {
    return null;
  }
}

export async function getPersonCredits(id: string | number) {
  try {
    const res = await apiClient.get(`${baseUrl}/person/${id}/combined_credits`);
    return res.data;
  } catch {
    return { cast: [], crew: [] };
  }
}

export async function getMovieGenres() {
  try {
    const res = await apiClient.get(apiLinks.movieGenres);
    return res.data.genres || [];
  } catch {
    return [];
  }
}

export async function getTvGenres() {
  try {
    const res = await apiClient.get(apiLinks.tvGenres);
    return res.data.genres || [];
  } catch {
    return [];
  }
}

export async function discoverMovies(params: Record<string, string | number>) {
  try {
    const res = await apiClient.get(apiLinks.discoverMovie, { params });
    return res.data;
  } catch {
    return { results: [] };
  }
}

export async function discoverTvShows(params: Record<string, string | number>) {
  try {
    const res = await apiClient.get(apiLinks.discoverTv, { params });
    return res.data;
  } catch {
    return { results: [] };
  }
}

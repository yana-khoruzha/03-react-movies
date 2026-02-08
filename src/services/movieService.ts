import axios from "axios";
import type { AxiosResponse } from "axios";
import type { Movie } from "../types/movie";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export interface FetchMoviesParams {
  query: string;
  page?: number;
  include_adult?: boolean;
  language?: string;
}

interface TmdbSearchResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface FetchMoviesResult {
  movies: Movie[];
  page: number;
  totalPages: number;
  totalResults: number;
}

export async function fetchMovies(
  params: FetchMoviesParams
): Promise<FetchMoviesResult> {

  const token = import.meta.env.VITE_TMDB_TOKEN as string;

  // Захист від помилки, якщо токен не підключився
  if (!token) {
    throw new Error("TMDB token is missing. Check your .env file.");
  }

  const { query, page = 1, include_adult = false, language = "en-US" } = params;

  try {
    const response: AxiosResponse<TmdbSearchResponse> = await axios.get(
      `${TMDB_BASE_URL}/search/movie`,
      {
        params: {
          query,
          page,
          include_adult,
          language,
        },
        headers: {
          Authorization: `Bearer ${token}`,
          accept: "application/json",
        },
      }
    );

    return {
      movies: response.data.results,
      page: response.data.page,
      totalPages: response.data.total_pages,
      totalResults: response.data.total_results,
    };
  } catch (error) {
    console.error("Error fetching movies:", error);
    throw error;
  }
}

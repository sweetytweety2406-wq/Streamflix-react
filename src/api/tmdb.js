import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original';
export const POSTER_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const tmdbClient = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'en-US',
  },
});

export const requests = {
  fetchTrending: '/trending/all/week',
  fetchNetflixOriginals: '/discover/tv?with_networks=213',
  fetchTopRated: '/movie/top_rated',
  fetchActionMovies: '/discover/movie?with_genres=28',
  fetchComedyMovies: '/discover/movie?with_genres=35',
  fetchHorrorMovies: '/discover/movie?with_genres=27',
  fetchSciFiMovies: '/discover/movie?with_genres=878',
  fetchAnime: '/discover/tv?with_genres=16&with_original_language=ja',
};

export const fetchMovies = async (endpoint) => {
  const { data } = await tmdbClient.get(endpoint);
  return data.results;
};

export const searchMovies = async (query) => {
  if (!query.trim()) return [];
  const { data } = await tmdbClient.get('/search/multi', {
    params: { query },
  });
  return data.results.filter((item) => item.backdrop_path || item.poster_path);
};

export const fetchTrailerKey = async (id, mediaType = 'movie') => {
  const type = mediaType === 'tv' ? 'tv' : 'movie';
  const { data } = await tmdbClient.get(`/${type}/${id}/videos`);
  const trailer = data.results.find(
    (vid) => vid.site === 'YouTube' && (vid.type === 'Trailer' || vid.type === 'Teaser')
  );
  return trailer ? trailer.key : null;
};

export default tmdbClient;

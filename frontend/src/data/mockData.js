// Mock data configuration for Netflix Clone
// Using TMDB API for real data

export const TMDB_API_KEY = 'c8dea14dc917687ac631a52620e4f7ad';
export const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';

// API endpoints
export const TMDB_ENDPOINTS = {
  trending: '/trending/all/week',
  netflixOriginals: '/discover/tv?with_networks=213',
  topRated: '/movie/top_rated',
  actionMovies: '/discover/movie?with_genres=28',
  comedyMovies: '/discover/movie?with_genres=35',
  horrorMovies: '/discover/movie?with_genres=27',
  romanceMovies: '/discover/movie?with_genres=10749',
  documentaries: '/discover/movie?with_genres=99',
  popular: '/movie/popular',
  upcoming: '/movie/upcoming',
  nowPlaying: '/movie/now_playing',
};

// Helper function to build image URL
export const getImageUrl = (path, size = 'original') => {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
};

// Fetch helper
export const fetchFromTMDB = async (endpoint, params = '') => {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}${endpoint}?api_key=${TMDB_API_KEY}&language=hu-HU${params}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('TMDB API Error:', error);
    return null;
  }
};

// Get video/trailer for a movie or TV show
export const getVideos = async (mediaType, id) => {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/${mediaType}/${id}/videos?api_key=${TMDB_API_KEY}`
    );
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching videos:', error);
    return [];
  }
};

// Navigation items
export const navItems = [
  { id: 1, label: 'Főoldal', href: '/' },
  { id: 2, label: 'Sorozatok', href: '/series' },
  { id: 3, label: 'Filmek', href: '/movies' },
  { id: 4, label: 'Új és népszerű', href: '/new' },
  { id: 5, label: 'Saját listám', href: '/my-list' },
];

// Profile data
export const profiles = [
  { id: 1, name: 'Felhasználó 1', avatar: 'https://occ-0-8407-2219.1.nflxso.net/dnm/api/v6/vN7bi_My87NPKvsBoib006Llxzg/AAAABXYofKdCJceEP7pdxcEZ9wWT80BsT42bvD2f9FwHfJuQ6K5yqLsVPj8xS-_jpsCIRi_8JcwqJLCWXVs.png?r=229' },
  { id: 2, name: 'Felhasználó 2', avatar: 'https://occ-0-8407-2219.1.nflxso.net/dnm/api/v6/vN7bi_My87NPKvsBoib006Llxzg/AAAABdYJV5wt63AcxNaDoqDXUhqZb55oN5Dxt1m-Fd_qkkfCgsmqHrPuzffkpLkSEjBleJvUpoSe7Ho6qXfmY1VTb_s.png?r=1d4' },
  { id: 3, name: 'Gyerekek', avatar: 'https://occ-0-8407-2219.1.nflxso.net/dnm/api/v6/vN7bi_My87NPKvsBoib006Llxzg/AAAABWu33TcylnaLZwSBDX-4MwXBv_xVJxd_MQZvJyZ6kxlJKOVF3lqyJbhkugPCYx6hzYplWoRVf2mTLjyMUhk1hyGpTkDy.png?r=229' },
];

// Genre mapping
export const genres = {
  28: 'Akció',
  12: 'Kaland',
  16: 'Animáció',
  35: 'Vígjáték',
  80: 'Krimi',
  99: 'Dokumentum',
  18: 'Dráma',
  10751: 'Családi',
  14: 'Fantasy',
  36: 'Történelmi',
  27: 'Horror',
  10402: 'Zenei',
  9648: 'Rejtély',
  10749: 'Romantikus',
  878: 'Sci-Fi',
  10770: 'TV Film',
  53: 'Thriller',
  10752: 'Háborús',
  37: 'Western',
};

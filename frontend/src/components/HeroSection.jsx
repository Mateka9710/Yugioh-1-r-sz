import React, { useState, useEffect } from 'react';
import { Play, Info } from 'lucide-react';
import { fetchFromTMDB, TMDB_ENDPOINTS, getImageUrl, getVideos } from '../data/mockData';

const HeroSection = ({ onPlayClick, onMoreInfoClick }) => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHeroMovie = async () => {
      const data = await fetchFromTMDB(TMDB_ENDPOINTS.trending);
      if (data && data.results && data.results.length > 0) {
        // Get a random movie from top 10
        const randomIndex = Math.floor(Math.random() * Math.min(10, data.results.length));
        setMovie(data.results[randomIndex]);
      }
      setLoading(false);
    };
    fetchHeroMovie();
  }, []);

  const handlePlay = async () => {
    if (movie) {
      const mediaType = movie.media_type || 'movie';
      const videos = await getVideos(mediaType, movie.id);
      const trailer = videos.find(
        (v) => v.type === 'Trailer' && v.site === 'YouTube'
      ) || videos.find((v) => v.site === 'YouTube');
      
      if (trailer) {
        onPlayClick(trailer.key, movie.title || movie.name);
      } else {
        // Search for trailer on YouTube
        const searchQuery = encodeURIComponent(`${movie.title || movie.name} official trailer`);
        window.open(`https://www.youtube.com/results?search_query=${searchQuery}`, '_blank');
      }
    }
  };

  if (loading) {
    return (
      <div className="relative h-[85vh] bg-[#141414] animate-pulse">
        <div className="absolute bottom-1/3 left-12 space-y-4">
          <div className="h-12 w-96 bg-gray-700 rounded"></div>
          <div className="h-4 w-80 bg-gray-700 rounded"></div>
          <div className="h-4 w-72 bg-gray-700 rounded"></div>
        </div>
      </div>
    );
  }

  if (!movie) return null;

  const title = movie.title || movie.name;
  const overview = movie.overview;
  const backdropPath = getImageUrl(movie.backdrop_path, 'original');

  return (
    <div className="relative h-[85vh] w-full">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${backdropPath})`,
        }}
      >
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end pb-32 px-4 md:px-12">
        <div className="max-w-2xl space-y-4">
          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
            {title}
          </h1>

          {/* Overview */}
          <p className="text-sm md:text-lg text-gray-200 line-clamp-3 drop-shadow-md">
            {overview}
          </p>

          {/* Buttons */}
          <div className="flex items-center gap-3 pt-4">
            <button
              onClick={handlePlay}
              className="flex items-center gap-2 px-6 md:px-8 py-2 md:py-3 bg-white hover:bg-white/80 text-black font-semibold rounded transition-all duration-300 transform hover:scale-105"
            >
              <Play className="w-5 h-5 md:w-6 md:h-6 fill-black" />
              <span className="text-base md:text-lg">Lejátszás</span>
            </button>
            <button
              onClick={() => onMoreInfoClick(movie)}
              className="flex items-center gap-2 px-6 md:px-8 py-2 md:py-3 bg-gray-500/70 hover:bg-gray-500/50 text-white font-semibold rounded transition-all duration-300"
            >
              <Info className="w-5 h-5 md:w-6 md:h-6" />
              <span className="text-base md:text-lg">További információ</span>
            </button>
          </div>

          {/* Rating Badge */}
          {movie.vote_average && (
            <div className="flex items-center gap-2 pt-2">
              <span className="px-2 py-1 bg-[#46d369] text-black text-sm font-bold rounded">
                {Math.round(movie.vote_average * 10)}% egyezés
              </span>
              <span className="text-gray-300 text-sm">
                {movie.release_date?.split('-')[0] || movie.first_air_date?.split('-')[0]}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

import React, { useEffect, useState } from 'react';
import { X, Play, Plus, ThumbsUp, VolumeX, Volume2, Check } from 'lucide-react';
import { getImageUrl, getVideos, genres } from '../data/mockData';

const DetailModal = ({ item, onClose, onPlayClick }) => {
  const [videos, setVideos] = useState([]);
  const [isMuted, setIsMuted] = useState(true);
  const [inMyList, setInMyList] = useState(false);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Fetch videos
    const fetchVideos = async () => {
      const mediaType = item.media_type || (item.first_air_date ? 'tv' : 'movie');
      const result = await getVideos(mediaType, item.id);
      setVideos(result || []);
    };
    fetchVideos();

    // Handle escape key
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [item, onClose]);

  const handlePlay = () => {
    const trailer = videos.find(
      (v) => v.type === 'Trailer' && v.site === 'YouTube'
    ) || videos.find((v) => v.site === 'YouTube');
    
    if (trailer) {
      onPlayClick(trailer.key, item.title || item.name);
    }
  };

  const title = item.title || item.name;
  const overview = item.overview;
  const backdropUrl = getImageUrl(item.backdrop_path, 'original');
  const year = item.release_date?.split('-')[0] || item.first_air_date?.split('-')[0];
  const rating = Math.round((item.vote_average || 0) * 10);
  const itemGenres = item.genre_ids?.map((id) => genres[id]).filter(Boolean);

  const trailer = videos.find(
    (v) => v.type === 'Trailer' && v.site === 'YouTube'
  ) || videos.find((v) => v.site === 'YouTube');

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-black/70"
      onClick={onClose}
    >
      <div className="min-h-screen flex items-start justify-center py-8">
        <div
          className="relative w-full max-w-4xl mx-4 bg-[#181818] rounded-lg overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#181818] hover:bg-gray-700 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          {/* Hero Section */}
          <div className="relative aspect-video bg-black">
            {trailer ? (
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=${isMuted ? 1 : 0}&rel=0&modestbranding=1&controls=0`}
                title={title}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : backdropUrl ? (
              <img
                src={backdropUrl}
                alt={title}
                className="w-full h-full object-cover"
              />
            ) : null}

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent pointer-events-none" />

            {/* Bottom Controls */}
            <div className="absolute bottom-8 left-0 right-0 px-8 flex items-end justify-between">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-white drop-shadow-lg">
                  {title}
                </h2>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePlay}
                    className="flex items-center gap-2 px-6 py-2 bg-white hover:bg-white/80 text-black font-semibold rounded transition-all"
                  >
                    <Play className="w-5 h-5 fill-black" />
                    Lejátszás
                  </button>
                  <button
                    onClick={() => setInMyList(!inMyList)}
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors ${
                      inMyList ? 'border-white bg-white/20' : 'border-gray-400 hover:border-white'
                    }`}
                  >
                    {inMyList ? (
                      <Check className="w-5 h-5 text-white" />
                    ) : (
                      <Plus className="w-5 h-5 text-white" />
                    )}
                  </button>
                  <button
                    onClick={() => setLiked(!liked)}
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors ${
                      liked ? 'border-white bg-white/20' : 'border-gray-400 hover:border-white'
                    }`}
                  >
                    <ThumbsUp className={`w-5 h-5 ${liked ? 'text-white fill-white' : 'text-white'}`} />
                  </button>
                </div>
              </div>

              {trailer && (
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="w-10 h-10 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center transition-colors"
                >
                  {isMuted ? (
                    <VolumeX className="w-5 h-5 text-white" />
                  ) : (
                    <Volume2 className="w-5 h-5 text-white" />
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Left Column */}
              <div className="md:col-span-2 space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-[#46d369] font-semibold">
                    {rating}% egyezés
                  </span>
                  {year && <span className="text-gray-400">{year}</span>}
                  <span className="px-1.5 py-0.5 border border-gray-500 text-gray-400 text-xs">
                    HD
                  </span>
                </div>
                <p className="text-white leading-relaxed">{overview}</p>
              </div>

              {/* Right Column */}
              <div className="space-y-3 text-sm">
                {itemGenres && itemGenres.length > 0 && (
                  <div>
                    <span className="text-gray-500">Műfajok: </span>
                    <span className="text-white">
                      {itemGenres.join(', ')}
                    </span>
                  </div>
                )}
                {item.vote_average && (
                  <div>
                    <span className="text-gray-500">Értékelés: </span>
                    <span className="text-white">
                      {item.vote_average.toFixed(1)} / 10
                    </span>
                  </div>
                )}
                {item.original_language && (
                  <div>
                    <span className="text-gray-500">Nyelv: </span>
                    <span className="text-white uppercase">
                      {item.original_language}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;

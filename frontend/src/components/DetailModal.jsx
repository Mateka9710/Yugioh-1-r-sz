import React, { useEffect, useState } from 'react';
import { X, Play, Plus, Star, VolumeX, Volume2, Check, Calendar, Clock, Users } from 'lucide-react';
import { episodes } from '../data/mockData';

const DetailModal = ({ item, type, onClose, onPlayClick }) => {
  const [inMyList, setInMyList] = useState(false);
  const [liked, setLiked] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Handle escape key
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  const handlePlay = () => {
    onPlayClick(item);
  };

  // Get series episodes if this is a series
  const seriesEpisodes = type === 'series' ? episodes[item.id] : null;

  const title = type === 'series' ? item.title : `${item.number}. ${item.title}`;
  const description = type === 'series' ? item.description : item.description;
  const imageUrl = type === 'series' ? item.banner : item.thumbnail;
  const youtubeId = type === 'series' ? 'SFnuBadB9Aw' : item.youtubeId;

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-black/80"
      onClick={onClose}
    >
      <div className="min-h-screen flex items-start justify-center py-8">
        <div
          className="relative w-full max-w-4xl mx-4 bg-[#0a0a12] rounded-lg overflow-hidden shadow-2xl border border-yellow-400/30"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#0a0a12] hover:bg-yellow-400/20 border border-yellow-400/50 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-yellow-400" />
          </button>

          {/* Hero Section */}
          <div className="relative aspect-video bg-black">
            {youtubeId ? (
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=${isMuted ? 1 : 0}&rel=0&modestbranding=1&controls=0`}
                title={title}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : imageUrl ? (
              <img
                src={imageUrl}
                alt={title}
                className="w-full h-full object-cover"
              />
            ) : null}

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-transparent to-transparent pointer-events-none" />

            {/* Bottom Controls */}
            <div className="absolute bottom-8 left-0 right-0 px-8 flex items-end justify-between">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500 drop-shadow-lg">
                  {title}
                </h2>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePlay}
                    className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-300 hover:to-orange-400 text-black font-bold rounded transition-all shadow-lg shadow-yellow-400/30"
                  >
                    <Play className="w-5 h-5 fill-black" />
                    Lejátszás
                  </button>
                  <button
                    onClick={() => setInMyList(!inMyList)}
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors ${
                      inMyList ? 'border-yellow-400 bg-yellow-400/20' : 'border-gray-500 hover:border-yellow-400'
                    }`}
                  >
                    {inMyList ? (
                      <Check className="w-5 h-5 text-yellow-400" />
                    ) : (
                      <Plus className="w-5 h-5 text-white" />
                    )}
                  </button>
                  <button
                    onClick={() => setLiked(!liked)}
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors ${
                      liked ? 'border-yellow-400 bg-yellow-400/20' : 'border-gray-500 hover:border-yellow-400'
                    }`}
                  >
                    <Star className={`w-5 h-5 ${liked ? 'text-yellow-400 fill-yellow-400' : 'text-white'}`} />
                  </button>
                </div>
              </div>

              {youtubeId && (
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="w-10 h-10 rounded-full border-2 border-gray-500 hover:border-yellow-400 flex items-center justify-center transition-colors"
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
                {type === 'series' && (
                  <div className="flex items-center gap-4 text-sm flex-wrap">
                    <span className="flex items-center gap-1 text-yellow-400">
                      <Star className="w-4 h-4 fill-yellow-400" />
                      {item.rating}% egyezés
                    </span>
                    <span className="flex items-center gap-1 text-gray-400">
                      <Calendar className="w-4 h-4" />
                      {item.year}
                    </span>
                    <span className="flex items-center gap-1 text-gray-400">
                      <Clock className="w-4 h-4" />
                      {item.episodes} epizód
                    </span>
                    <span className="px-2 py-0.5 border border-yellow-400/50 text-yellow-400 text-xs font-bold">
                      HD
                    </span>
                  </div>
                )}
                <p className="text-gray-200 leading-relaxed">{description}</p>
              </div>

              {/* Right Column */}
              <div className="space-y-4 text-sm">
                {type === 'series' && item.genres && (
                  <div>
                    <span className="text-gray-500">Műfajok: </span>
                    <span className="text-white">
                      {item.genres.join(', ')}
                    </span>
                  </div>
                )}
                {type === 'series' && item.characters && (
                  <div>
                    <span className="text-gray-500">Fő karakterek: </span>
                    <span className="text-white">
                      {item.characters.join(', ')}
                    </span>
                  </div>
                )}
                {type === 'episode' && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-white">{item.duration}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Episodes List for Series */}
            {type === 'series' && seriesEpisodes && (
              <div className="mt-8">
                <h3 className="text-xl font-bold text-white mb-4">Epizódok</h3>
                <div className="space-y-3">
                  {seriesEpisodes.map((episode) => (
                    <div
                      key={episode.id}
                      className="flex items-center gap-4 p-3 bg-white/5 hover:bg-yellow-400/10 rounded-lg cursor-pointer transition-colors group"
                      onClick={() => onPlayClick(episode)}
                    >
                      <div className="relative w-32 h-20 flex-shrink-0 rounded overflow-hidden">
                        <img
                          src={episode.thumbnail}
                          alt={episode.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/300x200/1a1a2e/eab308?text=Yu-Gi-Oh!';
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="w-8 h-8 text-yellow-400 fill-yellow-400" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white font-semibold group-hover:text-yellow-400 transition-colors">
                          {episode.number}. {episode.title}
                        </h4>
                        <p className="text-gray-400 text-sm line-clamp-2">{episode.description}</p>
                        <span className="text-gray-500 text-xs">{episode.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;

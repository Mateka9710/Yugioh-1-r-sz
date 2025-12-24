import React, { useState, useEffect } from 'react';
import { Play, Info, Star, Sparkles } from 'lucide-react';
import { yugiohSeries } from '../data/mockData';

const HeroSection = ({ onPlayClick, onMoreInfoClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const series = yugiohSeries[currentIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % yugiohSeries.length);
        setIsTransitioning(false);
      }, 500);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handlePlay = () => {
    onPlayClick(series);
  };

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      {/* Background with gradient and poster */}
      <div
        className={`absolute inset-0 transition-all duration-1000 ${isTransitioning ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}
      >
        {/* Dark gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a2e] via-[#0a0a12] to-[#0f1a0a]" />
        
        {/* Poster image on right side */}
        <div className="absolute right-0 top-0 bottom-0 w-2/3 hidden md:block overflow-hidden">
          <img 
            src={series.poster}
            alt={series.title}
            className="w-full h-full object-cover object-center opacity-70"
            onError={(e) => {
              e.target.style.opacity = '0';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a12] via-[#0a0a12]/60 to-transparent" />
        </div>
        {/* Animated Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-yellow-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `twinkle ${2 + Math.random() * 3}s infinite`,
                animationDelay: `${Math.random() * 2}s`,
                opacity: 0.4 + Math.random() * 0.4,
              }}
            />
          ))}
        </div>
        
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-transparent to-[#0a0a12]/50" />
        
        {/* Decorative border */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-50" />
      </div>

      {/* Content */}
      <div className={`relative h-full flex flex-col justify-end pb-32 px-4 md:px-12 transition-all duration-500 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
        <div className="max-w-2xl space-y-4">
          {/* Series Badge */}
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-400 text-sm font-semibold tracking-wider uppercase">
              Anime Sorozat
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-lg">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500">
              {series.title}
            </span>
          </h1>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-yellow-400 font-bold">{series.rating}%</span>
            </div>
            <span className="text-gray-300">{series.year}</span>
            <span className="text-gray-300">{series.episodes} epizód</span>
            <span className="px-2 py-0.5 border border-gray-500 text-gray-300 text-xs">HD</span>
          </div>

          {/* Description */}
          <p className="text-sm md:text-lg text-gray-200 line-clamp-3 drop-shadow-md leading-relaxed">
            {series.description}
          </p>

          {/* Genres */}
          <div className="flex flex-wrap gap-2">
            {series.genres.map((genre, index) => (
              <span
                key={index}
                className="px-3 py-1 text-xs bg-yellow-400/10 text-yellow-400 border border-yellow-400/30 rounded-full"
              >
                {genre}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 pt-4">
            <button
              onClick={handlePlay}
              className="flex items-center gap-2 px-6 md:px-8 py-2 md:py-3 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-300 hover:to-orange-400 text-black font-bold rounded transition-all duration-300 transform hover:scale-105 shadow-lg shadow-yellow-400/30"
            >
              <Play className="w-5 h-5 md:w-6 md:h-6 fill-black" />
              <span className="text-base md:text-lg">Lejátszás</span>
            </button>
            <button
              onClick={() => onMoreInfoClick(series)}
              className="flex items-center gap-2 px-6 md:px-8 py-2 md:py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded transition-all duration-300 border border-white/20"
            >
              <Info className="w-5 h-5 md:w-6 md:h-6" />
              <span className="text-base md:text-lg">További információ</span>
            </button>
          </div>
        </div>

        {/* Series Indicators */}
        <div className="absolute bottom-8 right-12 hidden md:flex items-center gap-2">
          {yugiohSeries.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsTransitioning(true);
                setTimeout(() => {
                  setCurrentIndex(index);
                  setIsTransitioning(false);
                }, 300);
              }}
              className={`w-12 h-1 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500'
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

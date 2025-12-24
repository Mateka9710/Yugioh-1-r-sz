import React from 'react';
import { yugiohSeries } from '../data/mockData';
import { Play, Star, Sparkles } from 'lucide-react';

const SeriesShowcase = ({ onPlayClick, onMoreInfoClick }) => {
  return (
    <div className="mb-12 px-4 md:px-12">
      <h2 className="text-xl md:text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-yellow-400" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]">
          Összes Sorozat
        </span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {yugiohSeries.map((series) => (
          <div
            key={series.id}
            className="group relative rounded-xl overflow-hidden cursor-pointer transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-yellow-400/30"
            onClick={() => onMoreInfoClick(series, 'series')}
          >
            {/* Background with actual image */}
            <div className="relative h-64 md:h-80">
              <img
                src={series.poster}
                alt={series.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-[#0a0a12]/40 to-transparent" />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-yellow-400/0 group-hover:bg-yellow-400/10 transition-colors duration-300" />

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onPlayClick(series);
                  }}
                  className="w-16 h-16 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg shadow-yellow-400/50 transform hover:scale-110 transition-transform animate-pulse"
                >
                  <Play className="w-8 h-8 fill-black text-black ml-1" />
                </button>
              </div>

              {/* Border Glow on Hover */}
              <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-yellow-400 group-hover:shadow-[0_0_20px_rgba(234,179,8,0.5)] transition-all duration-300" />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-yellow-400 transition-colors drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]">
                {series.shortTitle}
              </h3>
              <div className="flex items-center gap-3 mt-2 text-sm">
                <span className="flex items-center gap-1 text-yellow-400 drop-shadow-[0_0_5px_rgba(234,179,8,0.5)]">
                  <Star className="w-4 h-4 fill-yellow-400" />
                  {series.rating}%
                </span>
                <span className="text-gray-300">{series.year}</span>
                <span className="text-gray-300">{series.episodes} ep.</span>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {series.genres.slice(0, 3).map((genre, index) => (
                  <span
                    key={index}
                    className="px-2 py-0.5 text-xs bg-yellow-400/20 text-yellow-400 rounded border border-yellow-400/30"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SeriesShowcase;

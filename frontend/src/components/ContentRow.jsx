import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Plus, Star, ChevronDown } from 'lucide-react';

const ContentCard = ({ item, onPlayClick, onMoreInfoClick, type = 'episode' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState(null);

  // Color themes for series
  const seriesColors = {
    dm: 'from-purple-800 to-yellow-600',
    gx: 'from-red-800 to-orange-500',
    '5ds': 'from-blue-800 to-cyan-500',
  };

  const handleMouseEnter = () => {
    const timeout = setTimeout(() => setIsHovered(true), 300);
    setHoverTimeout(timeout);
  };

  const handleMouseLeave = () => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
    setIsHovered(false);
  };

  const handlePlay = (e) => {
    e.stopPropagation();
    onPlayClick(item);
  };

  // Determine display based on type
  const title = type === 'series' ? item.shortTitle : `${item.number}. ${item.title}`;
  const subtitle = type === 'series' ? `${item.episodes} epizód` : item.duration;

  return (
    <div
      className={`relative flex-shrink-0 cursor-pointer transition-all duration-300 ${
        type === 'series' ? 'w-36 md:w-44' : 'w-56 md:w-72'
      } ${isHovered ? 'z-50 scale-110' : 'z-0 scale-100'}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onMoreInfoClick(item, type)}
    >
      <div className={`relative overflow-hidden rounded-lg border-2 transition-all duration-300 ${
        isHovered ? 'border-yellow-400 shadow-lg shadow-yellow-400/30' : 'border-transparent'
      }`}>
        {type === 'series' ? (
          // Series card with gradient background
          <div className={`w-full bg-gradient-to-br ${seriesColors[item.id] || 'from-gray-800 to-gray-600'} ${
            type === 'series' ? 'h-52 md:h-64' : 'h-32 md:h-40'
          } flex items-center justify-center`}>
            <span className="text-white font-bold text-lg text-center px-2">{item.shortTitle}</span>
          </div>
        ) : (
          // Episode card with thumbnail
          <div className={`w-full bg-gradient-to-br from-gray-800 to-gray-700 ${
            type === 'series' ? 'h-52 md:h-64' : 'h-32 md:h-40'
          } flex items-center justify-center relative`}>
            <img
              src={item.thumbnail}
              alt={title}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        )}
        
        {/* Hover Overlay */}
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-transparent to-transparent" />
        )}
        
        {/* Play Button on Hover */}
        {isHovered && (
          <button
            onClick={handlePlay}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform"
          >
            <Play className="w-6 h-6 fill-black text-black ml-1" />
          </button>
        )}

        {/* Episode Number Badge */}
        {type === 'episode' && (
          <div className="absolute top-2 left-2 px-2 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded text-black text-xs font-bold">
            {item.number}. rész
          </div>
        )}
      </div>

      {/* Hover Card Info */}
      {isHovered && (
        <div className="absolute top-full left-0 right-0 bg-[#0a0a12] p-3 rounded-b-lg border-2 border-t-0 border-yellow-400 shadow-lg shadow-yellow-400/20 -mt-1">
          {/* Action Buttons */}
          <div className="flex items-center gap-2 mb-2">
            <button
              onClick={handlePlay}
              className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center transition-transform hover:scale-110"
            >
              <Play className="w-4 h-4 fill-black text-black" />
            </button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-500 hover:border-yellow-400 flex items-center justify-center transition-colors group">
              <Plus className="w-4 h-4 text-gray-400 group-hover:text-yellow-400" />
            </button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-500 hover:border-yellow-400 flex items-center justify-center transition-colors group">
              <Star className="w-4 h-4 text-gray-400 group-hover:text-yellow-400 group-hover:fill-yellow-400" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMoreInfoClick(item, type);
              }}
              className="ml-auto w-8 h-8 rounded-full border-2 border-gray-500 hover:border-yellow-400 flex items-center justify-center transition-colors group"
            >
              <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-yellow-400" />
            </button>
          </div>

          {/* Info */}
          <div className="space-y-1">
            <h4 className="text-white text-sm font-semibold truncate">{title}</h4>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span>{subtitle}</span>
              {type === 'series' && item.rating && (
                <span className="flex items-center gap-1 text-yellow-400">
                  <Star className="w-3 h-3 fill-yellow-400" />
                  {item.rating}%
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ContentRow = ({ title, items, onPlayClick, onMoreInfoClick, type = 'episode' }) => {
  const rowRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkArrows = () => {
    if (rowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkArrows();
    const row = rowRef.current;
    if (row) {
      row.addEventListener('scroll', checkArrows);
      return () => row.removeEventListener('scroll', checkArrows);
    }
  }, [items]);

  const scroll = (direction) => {
    if (rowRef.current) {
      const scrollAmount = rowRef.current.clientWidth * 0.8;
      rowRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="relative mb-10 group/row">
      <h2 className="text-lg md:text-xl font-bold text-white mb-3 px-4 md:px-12 flex items-center gap-2">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
          {title}
        </span>
        <ChevronRight className="w-5 h-5 text-yellow-400 opacity-0 group-hover/row:opacity-100 transition-opacity" />
      </h2>

      <div className="relative">
        {/* Left Arrow */}
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-40 w-12 bg-gradient-to-r from-[#0a0a12] to-transparent flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity duration-300"
          >
            <ChevronLeft className="w-8 h-8 text-yellow-400" />
          </button>
        )}

        {/* Content */}
        <div
          ref={rowRef}
          className="flex gap-3 overflow-x-scroll scrollbar-hide px-4 md:px-12 py-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((item) => (
            <ContentCard
              key={item.id}
              item={item}
              onPlayClick={onPlayClick}
              onMoreInfoClick={onMoreInfoClick}
              type={type}
            />
          ))}
        </div>

        {/* Right Arrow */}
        {showRightArrow && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-40 w-12 bg-gradient-to-l from-[#0a0a12] to-transparent flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity duration-300"
          >
            <ChevronRight className="w-8 h-8 text-yellow-400" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ContentRow;

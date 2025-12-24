import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';
import { getImageUrl, getVideos, genres } from '../data/mockData';

const ContentCard = ({ item, onPlayClick, onMoreInfoClick, isLarge }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState(null);

  const handleMouseEnter = () => {
    const timeout = setTimeout(() => setIsHovered(true), 300);
    setHoverTimeout(timeout);
  };

  const handleMouseLeave = () => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
    setIsHovered(false);
  };

  const handlePlay = async (e) => {
    e.stopPropagation();
    const mediaType = item.media_type || (item.first_air_date ? 'tv' : 'movie');
    const videos = await getVideos(mediaType, item.id);
    const trailer = videos.find(
      (v) => v.type === 'Trailer' && v.site === 'YouTube'
    ) || videos.find((v) => v.site === 'YouTube');
    
    if (trailer) {
      onPlayClick(trailer.key, item.title || item.name);
    }
  };

  const imagePath = isLarge ? item.poster_path : item.backdrop_path || item.poster_path;
  const imageUrl = getImageUrl(imagePath, isLarge ? 'w500' : 'w500');
  const title = item.title || item.name;
  const year = item.release_date?.split('-')[0] || item.first_air_date?.split('-')[0];
  const itemGenres = item.genre_ids?.slice(0, 3).map((id) => genres[id]).filter(Boolean);

  if (!imageUrl) return null;

  return (
    <div
      className={`relative flex-shrink-0 cursor-pointer transition-all duration-300 ${
        isLarge ? 'w-32 md:w-40' : 'w-48 md:w-64'
      } ${isHovered ? 'z-50 scale-125' : 'z-0 scale-100'}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onMoreInfoClick(item)}
    >
      <div className={`relative overflow-hidden rounded-md ${
        isHovered ? 'rounded-b-none' : ''
      }`}>
        <img
          src={imageUrl}
          alt={title}
          className={`w-full object-cover transition-all duration-300 ${
            isLarge ? 'h-48 md:h-60' : 'h-28 md:h-36'
          }`}
          loading="lazy"
        />
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />
        )}
      </div>

      {/* Hover Card */}
      {isHovered && (
        <div className="absolute top-full left-0 right-0 bg-[#181818] p-3 rounded-b-md shadow-2xl">
          {/* Action Buttons */}
          <div className="flex items-center gap-2 mb-3">
            <button
              onClick={handlePlay}
              className="w-8 h-8 rounded-full bg-white hover:bg-white/80 flex items-center justify-center transition-colors"
            >
              <Play className="w-4 h-4 fill-black text-black" />
            </button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center transition-colors group">
              <Plus className="w-4 h-4 text-gray-400 group-hover:text-white" />
            </button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center transition-colors group">
              <ThumbsUp className="w-4 h-4 text-gray-400 group-hover:text-white" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMoreInfoClick(item);
              }}
              className="ml-auto w-8 h-8 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center transition-colors group"
            >
              <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-white" />
            </button>
          </div>

          {/* Info */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#46d369] font-semibold">
                {Math.round((item.vote_average || 0) * 10)}% egyezés
              </span>
              {year && <span className="text-gray-400">{year}</span>}
            </div>
            <div className="flex flex-wrap gap-1">
              {itemGenres?.map((genre, index) => (
                <span key={index} className="text-xs text-white">
                  {genre}
                  {index < itemGenres.length - 1 && (
                    <span className="text-gray-500 mx-1">•</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ContentRow = ({ title, items, onPlayClick, onMoreInfoClick, isLargeRow = false }) => {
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
    <div className="relative mb-8 group/row">
      <h2 className="text-lg md:text-xl font-semibold text-white mb-2 px-4 md:px-12 hover:text-gray-300 cursor-pointer transition-colors">
        {title}
      </h2>

      <div className="relative">
        {/* Left Arrow */}
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-40 w-12 bg-black/50 hover:bg-black/80 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity duration-300"
          >
            <ChevronLeft className="w-8 h-8 text-white" />
          </button>
        )}

        {/* Content */}
        <div
          ref={rowRef}
          className="flex gap-2 overflow-x-scroll scrollbar-hide px-4 md:px-12 py-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((item) => (
            <ContentCard
              key={item.id}
              item={item}
              onPlayClick={onPlayClick}
              onMoreInfoClick={onMoreInfoClick}
              isLarge={isLargeRow}
            />
          ))}
        </div>

        {/* Right Arrow */}
        {showRightArrow && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-40 w-12 bg-black/50 hover:bg-black/80 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity duration-300"
          >
            <ChevronRight className="w-8 h-8 text-white" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ContentRow;

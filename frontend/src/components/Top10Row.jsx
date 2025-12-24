import React, { useState, useEffect } from 'react';
import { fetchFromTMDB, TMDB_ENDPOINTS, getImageUrl } from '../data/mockData';

const Top10Row = ({ onPlayClick, onMoreInfoClick }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTop10 = async () => {
      const data = await fetchFromTMDB(TMDB_ENDPOINTS.popular);
      if (data && data.results) {
        setItems(data.results.slice(0, 10));
      }
      setLoading(false);
    };
    fetchTop10();
  }, []);

  if (loading || items.length === 0) return null;

  return (
    <div className="mb-8">
      <h2 className="text-lg md:text-xl font-semibold text-white mb-4 px-4 md:px-12">
        Ma a Top 10 Magyarországon
      </h2>
      <div
        className="flex gap-4 overflow-x-scroll scrollbar-hide px-4 md:px-12 py-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            className="relative flex-shrink-0 cursor-pointer group"
            onClick={() => onMoreInfoClick(item)}
          >
            {/* Number */}
            <div className="absolute -left-6 bottom-0 z-10 pointer-events-none">
              <span
                className="text-[120px] md:text-[160px] font-bold leading-none"
                style={{
                  WebkitTextStroke: '3px #595959',
                  color: 'transparent',
                  fontFamily: 'Arial Black, sans-serif',
                }}
              >
                {index + 1}
              </span>
            </div>

            {/* Poster */}
            <div className="relative ml-8 w-24 md:w-32 overflow-hidden rounded-md transition-transform duration-300 group-hover:scale-110">
              <img
                src={getImageUrl(item.poster_path, 'w342')}
                alt={item.title || item.name}
                className="w-full h-36 md:h-48 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Top10Row;

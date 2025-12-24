import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const VideoModal = ({ videoId, title, onClose }) => {
  useEffect(() => {
    // Prevent body scroll when modal is open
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

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl mx-4 bg-[#0a0a12] rounded-lg overflow-hidden shadow-2xl border-2 border-yellow-400/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="absolute top-4 right-4 z-10">
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[#0a0a12] hover:bg-yellow-400/20 border border-yellow-400/50 flex items-center justify-center transition-colors"
          >
            <X className="w-6 h-6 text-yellow-400" />
          </button>
        </div>

        {/* Video Container */}
        <div className="relative pt-[56.25%] bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
            title={title}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Title */}
        {title && (
          <div className="p-6 bg-gradient-to-t from-[#0a0a12] to-transparent">
            <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
              {title}
            </h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoModal;

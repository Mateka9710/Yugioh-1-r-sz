import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ContentRow from '../components/ContentRow';
import SeriesShowcase from '../components/SeriesShowcase';
import Footer from '../components/Footer';
import VideoModal from '../components/VideoModal';
import DetailModal from '../components/DetailModal';
import { episodes, yugiohSeries } from '../data/mockData';

const HomePage = () => {
  const [videoModal, setVideoModal] = useState({ isOpen: false, videoId: '', title: '' });
  const [detailModal, setDetailModal] = useState({ isOpen: false, item: null, type: 'series' });

  const handlePlayClick = (item) => {
    // Determine videoId based on item type
    let videoId = '';
    let title = '';

    if (item.youtubeId) {
      // Episode
      videoId = item.youtubeId;
      title = `${item.number}. ${item.title}`;
    } else if (item.youtubePlaylist) {
      // Series - use first episode
      const seriesEpisodes = episodes[item.id];
      if (seriesEpisodes && seriesEpisodes.length > 0) {
        videoId = seriesEpisodes[0].youtubeId;
        title = `${item.title} - 1. epizód`;
      }
    }

    if (videoId) {
      setVideoModal({ isOpen: true, videoId, title });
      setDetailModal({ isOpen: false, item: null, type: 'series' });
    }
  };

  const handleMoreInfoClick = (item, type = 'series') => {
    setDetailModal({ isOpen: true, item, type });
  };

  const closeVideoModal = () => {
    setVideoModal({ isOpen: false, videoId: '', title: '' });
  };

  const closeDetailModal = () => {
    setDetailModal({ isOpen: false, item: null, type: 'series' });
  };

  return (
    <div className="min-h-screen bg-[#0a0a12]">
      <Navbar />
      
      <main>
        <HeroSection
          onPlayClick={handlePlayClick}
          onMoreInfoClick={(item) => handleMoreInfoClick(item, 'series')}
        />

        <div className="relative -mt-24 z-10">
          {/* Series Row */}
          <ContentRow
            title="Sorozatok"
            items={yugiohSeries}
            onPlayClick={handlePlayClick}
            onMoreInfoClick={(item) => handleMoreInfoClick(item, 'series')}
            type="series"
          />

          {/* Series Showcase */}
          <SeriesShowcase
            onPlayClick={handlePlayClick}
            onMoreInfoClick={handleMoreInfoClick}
          />

          {/* DM Episodes */}
          <ContentRow
            title="Yu-Gi-Oh! Duel Monsters - Epizódok"
            items={episodes.dm}
            onPlayClick={handlePlayClick}
            onMoreInfoClick={(item) => handleMoreInfoClick(item, 'episode')}
            type="episode"
          />

          {/* GX Episodes */}
          <ContentRow
            title="Yu-Gi-Oh! GX - Epizódok"
            items={episodes.gx}
            onPlayClick={handlePlayClick}
            onMoreInfoClick={(item) => handleMoreInfoClick(item, 'episode')}
            type="episode"
          />

          {/* 5D's Episodes */}
          <ContentRow
            title="Yu-Gi-Oh! 5D's - Epizódok"
            items={episodes['5ds']}
            onPlayClick={handlePlayClick}
            onMoreInfoClick={(item) => handleMoreInfoClick(item, 'episode')}
            type="episode"
          />
        </div>
      </main>

      <Footer />

      {/* Video Modal */}
      {videoModal.isOpen && (
        <VideoModal
          videoId={videoModal.videoId}
          title={videoModal.title}
          onClose={closeVideoModal}
        />
      )}

      {/* Detail Modal */}
      {detailModal.isOpen && detailModal.item && (
        <DetailModal
          item={detailModal.item}
          type={detailModal.type}
          onClose={closeDetailModal}
          onPlayClick={handlePlayClick}
        />
      )}
    </div>
  );
};

export default HomePage;

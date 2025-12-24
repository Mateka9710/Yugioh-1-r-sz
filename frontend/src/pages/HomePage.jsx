import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ContentRow from '../components/ContentRow';
import SeriesShowcase from '../components/SeriesShowcase';
import Footer from '../components/Footer';
import VideoModal from '../components/VideoModal';
import DetailModal from '../components/DetailModal';
import GlobalChat from '../components/GlobalChat';
import LoginModal from '../components/LoginModal';
import { episodes, yugiohSeries } from '../data/mockData';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HomePage = () => {
  const [videoModal, setVideoModal] = useState({ isOpen: false, videoId: '', title: '' });
  const [detailModal, setDetailModal] = useState({ isOpen: false, item: null, type: 'series' });
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [favorites, setFavorites] = useState([]);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('yugioh_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      // Refresh user data from server
      refreshUser(parsedUser.id);
    } else {
      // Show login after 2 seconds
      setTimeout(() => setShowLogin(true), 2000);
    }
  }, []);

  // Refresh user data
  const refreshUser = async (userId) => {
    try {
      const response = await axios.get(`${API}/users/${userId}`);
      setUser(response.data);
      localStorage.setItem('yugioh_user', JSON.stringify(response.data));
      
      // Load favorites
      const favResponse = await axios.get(`${API}/favorites/${userId}`);
      setFavorites(favResponse.data);
    } catch (error) {
      console.error('Error refreshing user:', error);
      localStorage.removeItem('yugioh_user');
      setShowLogin(true);
    }
  };

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleUserUpdate = (userData) => {
    setUser(userData);
    localStorage.setItem('yugioh_user', JSON.stringify(userData));
  };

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

      {/* Global Chat */}
      <GlobalChat user={user} onUserUpdate={handleUserUpdate} />

      {/* Login Modal */}
      <LoginModal
        isOpen={showLogin && !user}
        onClose={() => setShowLogin(false)}
        onLogin={handleLogin}
      />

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

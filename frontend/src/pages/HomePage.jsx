import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ContentRow from '../components/ContentRow';
import SeriesShowcase from '../components/SeriesShowcase';
import Footer from '../components/Footer';
import VideoModal from '../components/VideoModal';
import DetailModal from '../components/DetailModal';
import GlobalChat from '../components/GlobalChat';
import ProfileSelector from '../components/ProfileSelector';
import { episodes, yugiohSeries, avatarOptions } from '../data/mockData';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HomePage = () => {
  const [videoModal, setVideoModal] = useState({ isOpen: false, videoId: '', title: '' });
  const [detailModal, setDetailModal] = useState({ isOpen: false, item: null, type: 'series' });
  const [user, setUser] = useState(null);
  const [profiles, setProfiles] = useState([]);
  const [showProfileSelector, setShowProfileSelector] = useState(true);
  const [favorites, setFavorites] = useState([]);

  // Load profiles from localStorage on mount
  useEffect(() => {
    const savedProfiles = localStorage.getItem('yugioh_profiles');
    const activeProfile = localStorage.getItem('yugioh_active_profile');
    
    if (savedProfiles) {
      const parsedProfiles = JSON.parse(savedProfiles);
      setProfiles(parsedProfiles);
      
      if (activeProfile) {
        const profile = parsedProfiles.find(p => p.id === activeProfile);
        if (profile) {
          handleSelectProfile(profile);
          return;
        }
      }
    }
    
    // Show profile selector if no active profile
    setShowProfileSelector(true);
  }, []);

  // Handle profile selection
  const handleSelectProfile = async (profile) => {
    try {
      // Sync profile with server
      const response = await axios.post(`${API}/profiles/sync`, {
        name: profile.name,
        avatar: profile.avatar,
        avatarId: profile.avatarId
      });
      
      setUser(response.data);
      localStorage.setItem('yugioh_active_profile', profile.id);
      setShowProfileSelector(false);
      
      // Load favorites
      try {
        const favResponse = await axios.get(`${API}/favorites/${response.data.id}`);
        setFavorites(favResponse.data);
      } catch (err) {
        console.error('Error loading favorites:', err);
      }
    } catch (error) {
      console.error('Error syncing profile:', error);
      // Still allow local usage
      setUser({
        id: profile.id,
        username: profile.name,
        avatar: profile.avatar,
        avatar_id: profile.avatarId,
        message_count: 0,
        level: 1,
        title: 'Kezdő Párbajozó',
        color: '#808080',
        next_threshold: 10
      });
      localStorage.setItem('yugioh_active_profile', profile.id);
      setShowProfileSelector(false);
    }
  };

  // Create new profile
  const handleCreateProfile = (profileData) => {
    const newProfile = {
      id: `profile_${Date.now()}`,
      name: profileData.name,
      avatar: profileData.avatar,
      avatarId: profileData.avatarId
    };
    
    const updatedProfiles = [...profiles, newProfile];
    setProfiles(updatedProfiles);
    localStorage.setItem('yugioh_profiles', JSON.stringify(updatedProfiles));
    
    // Auto-select the new profile
    handleSelectProfile(newProfile);
  };

  // Edit profile
  const handleEditProfile = (updatedProfile) => {
    const updatedProfiles = profiles.map(p => 
      p.id === updatedProfile.id ? updatedProfile : p
    );
    setProfiles(updatedProfiles);
    localStorage.setItem('yugioh_profiles', JSON.stringify(updatedProfiles));
    
    // If editing active profile, update user too
    if (user && user.username === updatedProfile.name) {
      handleSelectProfile(updatedProfile);
    }
  };

  // Switch profile
  const handleSwitchProfile = () => {
    setShowProfileSelector(true);
    setUser(null);
    localStorage.removeItem('yugioh_active_profile');
  };

  const handleUserUpdate = (userData) => {
    setUser(userData);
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

  // Show profile selector
  if (showProfileSelector) {
    return (
      <ProfileSelector
        profiles={profiles}
        onSelectProfile={handleSelectProfile}
        onCreateProfile={handleCreateProfile}
        onEditProfile={handleEditProfile}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a12]">
      <Navbar user={user} onSwitchProfile={handleSwitchProfile} />
      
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

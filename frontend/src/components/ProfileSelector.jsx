import React, { useState } from 'react';
import { Plus, Edit2, Check, X, Eye, Trash2, AlertTriangle } from 'lucide-react';
import { avatarOptions } from '../data/mockData';

// Custom Millennium Eye Logo Component
const MillenniumLogo = ({ size = 'lg' }) => {
  const sizeClasses = size === 'lg' ? 'w-12 h-12' : 'w-8 h-8';
  return (
    <div className={`relative ${sizeClasses} flex items-center justify-center`}>
      <div className="absolute inset-0 bg-yellow-400/30 rounded-full blur-md animate-pulse" />
      <svg viewBox="0 0 100 100" className={`${sizeClasses} relative z-10 drop-shadow-[0_0_15px_rgba(234,179,8,0.8)]`}>
        <polygon 
          points="50,5 95,90 5,90" 
          fill="url(#goldGradient2)" 
          stroke="#fbbf24" 
          strokeWidth="2"
        />
        <ellipse cx="50" cy="55" rx="20" ry="12" fill="#0a0a12" />
        <ellipse cx="50" cy="55" rx="12" ry="8" fill="#eab308" />
        <circle cx="50" cy="55" r="5" fill="#0a0a12" />
        <circle cx="52" cy="53" r="2" fill="#fff" />
        <path d="M30 55 Q25 70 35 75" stroke="#eab308" strokeWidth="2" fill="none" />
        <path d="M70 55 Q75 70 65 75" stroke="#eab308" strokeWidth="2" fill="none" />
        <defs>
          <linearGradient id="goldGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

const ProfileSelector = ({ profiles, onSelectProfile, onCreateProfile, onEditProfile, onDeleteProfile, onLogout }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isManaging, setIsManaging] = useState(false);
  const [editingProfile, setEditingProfile] = useState(null);
  const [deletingProfile, setDeletingProfile] = useState(null);
  const [newProfileName, setNewProfileName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(avatarOptions[0]);

  const handleCreateProfile = () => {
    if (newProfileName.trim()) {
      onCreateProfile({
        name: newProfileName.trim(),
        avatar: selectedAvatar.image,
        avatarId: selectedAvatar.id
      });
      setIsCreating(false);
      setNewProfileName('');
      setSelectedAvatar(avatarOptions[0]);
    }
  };

  const handleEditProfile = () => {
    if (editingProfile && newProfileName.trim()) {
      onEditProfile({
        ...editingProfile,
        name: newProfileName.trim(),
        avatar: selectedAvatar.image,
        avatarId: selectedAvatar.id
      });
      setIsEditing(false);
      setEditingProfile(null);
      setNewProfileName('');
    }
  };

  const handleDeleteProfile = () => {
    if (deletingProfile) {
      onDeleteProfile(deletingProfile.id);
      setDeletingProfile(null);
    }
  };

  const startEditing = (profile) => {
    setEditingProfile(profile);
    setNewProfileName(profile.name);
    const avatar = avatarOptions.find(a => a.id === profile.avatar_id) || avatarOptions[0];
    setSelectedAvatar(avatar);
    setIsEditing(true);
    setIsManaging(false);
  };

  // Delete confirmation modal
  if (deletingProfile) {
    return (
      <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#0a0a12]/90 border border-red-500/50 rounded-2xl p-8 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Profil törlése</h2>
            <p className="text-gray-400">
              Biztosan törölni szeretnéd a <span className="text-yellow-400 font-semibold">"{deletingProfile.name}"</span> profilt?
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Ez a művelet nem visszavonható. A profil összes adata, beleértve a kedvenceket és előzményeket, véglegesen törlődik.
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setDeletingProfile(null)}
              className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-lg text-white font-semibold transition-colors"
            >
              Mégse
            </button>
            <button
              onClick={handleDeleteProfile}
              className="flex-1 py-3 bg-red-500 hover:bg-red-600 rounded-lg text-white font-bold transition-colors flex items-center justify-center gap-2"
            >
              <Trash2 className="w-5 h-5" />
              Törlés
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Avatar selection modal (create/edit)
  if (isCreating || isEditing) {
    return (
      <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
              {isEditing ? 'Profil szerkesztése' : 'Új profil létrehozása'}
            </h1>
            <p className="text-gray-400">Válassz avatart és adj meg egy nevet</p>
          </div>

          {/* Name Input */}
          <div className="mb-8">
            <label className="block text-gray-400 text-sm mb-2">Profil neve</label>
            <input
              type="text"
              value={newProfileName}
              onChange={(e) => setNewProfileName(e.target.value)}
              placeholder="pl. Yugi Mester"
              className="w-full bg-black/30 border border-yellow-400/30 rounded-lg px-4 py-3 text-white text-lg placeholder-gray-500 focus:outline-none focus:border-yellow-400 focus:shadow-[0_0_15px_rgba(234,179,8,0.3)] transition-all"
              autoFocus
            />
          </div>

          {/* Avatar Selection */}
          <div className="mb-8">
            <label className="block text-gray-400 text-sm mb-4">Válassz avatart</label>
            <div className="grid grid-cols-3 gap-4">
              {avatarOptions.map((avatar) => (
                <button
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar)}
                  className={`relative rounded-xl overflow-hidden transition-all duration-300 ${
                    selectedAvatar.id === avatar.id
                      ? 'ring-4 ring-yellow-400 scale-105 shadow-[0_0_20px_rgba(234,179,8,0.5)]'
                      : 'hover:scale-105 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={avatar.image}
                    alt={avatar.name}
                    className="w-full aspect-square object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-2 left-0 right-0 text-center">
                    <span className="text-white text-sm font-semibold drop-shadow-lg">{avatar.name}</span>
                  </div>
                  {selectedAvatar.id === avatar.id && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center shadow-lg">
                      <Check className="w-4 h-4 text-black" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => {
                setIsCreating(false);
                setIsEditing(false);
                setEditingProfile(null);
                setNewProfileName('');
              }}
              className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-lg text-white font-semibold transition-colors"
            >
              Mégse
            </button>
            <button
              onClick={isEditing ? handleEditProfile : handleCreateProfile}
              disabled={!newProfileName.trim()}
              className="flex-1 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-300 hover:to-orange-400 rounded-lg text-black font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(234,179,8,0.4)]"
            >
              {isEditing ? 'Mentés' : 'Létrehozás'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a12] flex flex-col items-center justify-center p-4">
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-yellow-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `twinkle ${2 + Math.random() * 3}s infinite`,
              animationDelay: `${Math.random() * 2}s`,
              opacity: 0.3 + Math.random() * 0.4,
            }}
          />
        ))}
      </div>

      {/* Logo */}
      <div className="flex items-center gap-3 mb-8 relative z-10">
        <MillenniumLogo size="lg" />
        <div className="flex flex-col leading-none">
          <span 
            className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-500 drop-shadow-[0_0_20px_rgba(234,179,8,0.7)]"
            style={{ fontFamily: 'Arial Black, sans-serif', letterSpacing: '2px' }}
          >
            YU-GI-OH!
          </span>
          <span className="text-sm text-yellow-400 tracking-[0.3em] drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]">
            MAGYARORSZÁG
          </span>
        </div>
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-white mb-12 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
        {isManaging ? 'Profilok kezelése' : 'Ki néz most?'}
      </h1>

      {/* Profiles Grid */}
      <div className="flex flex-wrap justify-center gap-6 mb-12 relative z-10">
        {profiles.map((profile) => (
          <div key={profile.id} className="relative group">
            <button
              onClick={() => !isManaging && onSelectProfile(profile)}
              className={`flex flex-col items-center gap-3 ${isManaging ? 'cursor-default' : ''}`}
              disabled={isManaging}
            >
              <div className={`relative w-32 h-32 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                isManaging ? 'border-yellow-400/50' : 'border-transparent group-hover:border-yellow-400 group-hover:shadow-[0_0_20px_rgba(234,179,8,0.4)]'
              } group-hover:scale-105`}>
                {profile.avatar ? (
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                    <span className="text-4xl font-bold text-black">{profile.name.charAt(0)}</span>
                  </div>
                )}
                
                {/* Manage mode overlay */}
                {isManaging && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        startEditing(profile);
                      }}
                      className="w-10 h-10 rounded-full bg-yellow-400 hover:bg-yellow-300 flex items-center justify-center transition-colors"
                    >
                      <Edit2 className="w-5 h-5 text-black" />
                    </button>
                    {profiles.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeletingProfile(profile);
                        }}
                        className="w-10 h-10 rounded-full bg-red-500 hover:bg-red-400 flex items-center justify-center transition-colors"
                      >
                        <Trash2 className="w-5 h-5 text-white" />
                      </button>
                    )}
                  </div>
                )}

                {/* Hover overlay (not in manage mode) */}
                {!isManaging && (
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                )}
              </div>
              <span className={`text-lg transition-colors ${
                isManaging ? 'text-gray-400' : 'text-gray-400 group-hover:text-white'
              }`}>
                {profile.name}
              </span>
              {/* Level badge */}
              {profile.level > 1 && (
                <span 
                  className="text-xs px-2 py-0.5 rounded"
                  style={{ backgroundColor: profile.color, color: profile.level >= 7 ? '#000' : '#fff' }}
                >
                  Lv.{profile.level}
                </span>
              )}
            </button>
          </div>
        ))}

        {/* Add Profile Button (not in manage mode) */}
        {!isManaging && profiles.length < 5 && (
          <button
            onClick={() => setIsCreating(true)}
            className="group flex flex-col items-center gap-3"
          >
            <div className="w-32 h-32 rounded-lg border-2 border-gray-600 group-hover:border-yellow-400 flex items-center justify-center transition-all duration-300 group-hover:scale-105 bg-white/5 group-hover:shadow-[0_0_20px_rgba(234,179,8,0.3)]">
              <Plus className="w-12 h-12 text-gray-600 group-hover:text-yellow-400 transition-colors" />
            </div>
            <span className="text-gray-400 group-hover:text-white text-lg transition-colors">
              Profil hozzáadása
            </span>
          </button>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 relative z-10">
        {isManaging ? (
          <button
            onClick={() => setIsManaging(false)}
            className="px-8 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-lg hover:from-yellow-300 hover:to-orange-400 transition-all shadow-[0_0_15px_rgba(234,179,8,0.4)]"
          >
            Kész
          </button>
        ) : (
          <>
            <button
              onClick={() => setIsManaging(true)}
              className="px-8 py-2 border border-gray-600 hover:border-yellow-400 text-gray-400 hover:text-yellow-400 rounded-lg transition-colors"
            >
              Profilok kezelése
            </button>
            <button
              onClick={onLogout}
              className="px-8 py-2 border border-gray-600 hover:border-red-400 text-gray-400 hover:text-red-400 rounded-lg transition-colors"
            >
              Kijelentkezés
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfileSelector;

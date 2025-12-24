import React, { useState } from 'react';
import { Star, Plus, Edit2, Check, X } from 'lucide-react';
import { avatarOptions } from '../data/mockData';

const ProfileSelector = ({ profiles, onSelectProfile, onCreateProfile, onEditProfile }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingProfile, setEditingProfile] = useState(null);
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

  const startEditing = (profile) => {
    setEditingProfile(profile);
    setNewProfileName(profile.name);
    const avatar = avatarOptions.find(a => a.id === profile.avatarId) || avatarOptions[0];
    setSelectedAvatar(avatar);
    setIsEditing(true);
  };

  // Avatar selection modal
  if (isCreating || isEditing) {
    return (
      <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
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
              className="w-full bg-white/10 border border-yellow-400/30 rounded-lg px-4 py-3 text-white text-lg placeholder-gray-500 focus:outline-none focus:border-yellow-400"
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
                      ? 'ring-4 ring-yellow-400 scale-105'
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
                    <span className="text-white text-sm font-semibold">{avatar.name}</span>
                  </div>
                  {selectedAvatar.id === avatar.id && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center">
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
              className="flex-1 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-300 hover:to-orange-400 rounded-lg text-black font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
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
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8">
        <Star className="w-10 h-10 text-yellow-400 fill-yellow-400" />
        <div className="flex flex-col leading-none">
          <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
            YU-GI-OH!
          </span>
          <span className="text-sm text-yellow-400 tracking-wider">
            MAGYARORSZÁG
          </span>
        </div>
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-white mb-12">Ki néz most?</h1>

      {/* Profiles Grid */}
      <div className="flex flex-wrap justify-center gap-6 mb-12">
        {profiles.map((profile) => (
          <button
            key={profile.id}
            onClick={() => onSelectProfile(profile)}
            className="group flex flex-col items-center gap-3"
          >
            <div className="relative w-32 h-32 rounded-lg overflow-hidden border-2 border-transparent group-hover:border-yellow-400 transition-all duration-300 group-hover:scale-105">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
              {/* Edit overlay */}
              <div 
                className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => {
                  e.stopPropagation();
                  startEditing(profile);
                }}
              >
                <Edit2 className="w-8 h-8 text-white" />
              </div>
            </div>
            <span className="text-gray-400 group-hover:text-white text-lg transition-colors">
              {profile.name}
            </span>
          </button>
        ))}

        {/* Add Profile Button */}
        {profiles.length < 5 && (
          <button
            onClick={() => setIsCreating(true)}
            className="group flex flex-col items-center gap-3"
          >
            <div className="w-32 h-32 rounded-lg border-2 border-gray-600 group-hover:border-yellow-400 flex items-center justify-center transition-all duration-300 group-hover:scale-105 bg-white/5">
              <Plus className="w-12 h-12 text-gray-600 group-hover:text-yellow-400 transition-colors" />
            </div>
            <span className="text-gray-400 group-hover:text-white text-lg transition-colors">
              Profil hozzáadása
            </span>
          </button>
        )}
      </div>

      {/* Manage Profiles Button */}
      <button
        onClick={() => setIsEditing(true)}
        className="px-8 py-2 border border-gray-600 hover:border-yellow-400 text-gray-400 hover:text-yellow-400 rounded transition-colors"
      >
        Profilok kezelése
      </button>
    </div>
  );
};

export default ProfileSelector;

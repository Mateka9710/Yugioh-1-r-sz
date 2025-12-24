import React, { useState, useEffect } from 'react';
import { User, Star, LogIn } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const LoginModal = ({ isOpen, onClose, onLogin }) => {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Kérlek adj meg egy felhasználónevet!');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${API}/users`, {
        username: username.trim()
      });
      
      // Save to localStorage
      localStorage.setItem('yugioh_user', JSON.stringify(response.data));
      
      onLogin(response.data);
      onClose();
    } catch (err) {
      setError('Hiba történt a bejelentkezés során!');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80" onClick={onClose}>
      <div
        className="bg-[#0a0a12] border border-yellow-400/30 rounded-xl p-6 w-full max-w-md mx-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
            <Star className="w-8 h-8 text-black fill-black" />
          </div>
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
            Üdv, Párbajozó!
          </h2>
          <p className="text-gray-400 mt-2">Add meg a felhasználóneved a belépéshez</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-400 text-sm mb-2">Felhasználónév</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="pl. YamiYugi"
              className="w-full bg-white/10 border border-yellow-400/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400"
              autoFocus
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm mb-4">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg text-black font-bold hover:from-yellow-300 hover:to-orange-400 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <span>Betöltés...</span>
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                <span>Belépés</span>
              </>
            )}
          </button>
        </form>

        <p className="text-center text-gray-500 text-xs mt-4">
          Írj üzeneteket a chatben és lépj szintet!
        </p>
      </div>
    </div>
  );
};

export default LoginModal;

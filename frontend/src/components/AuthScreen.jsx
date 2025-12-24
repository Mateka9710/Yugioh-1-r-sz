import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, LogIn, UserPlus, AlertCircle } from 'lucide-react';

// Custom Millennium Eye Logo Component
const MillenniumLogo = () => (
  <div className="relative w-16 h-16 flex items-center justify-center">
    <div className="absolute inset-0 bg-yellow-400/30 rounded-full blur-lg animate-pulse" />
    <svg viewBox="0 0 100 100" className="w-14 h-14 relative z-10 drop-shadow-[0_0_20px_rgba(234,179,8,0.8)]">
      <polygon 
        points="50,5 95,90 5,90" 
        fill="url(#goldGradientAuth)" 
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
        <linearGradient id="goldGradientAuth" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

const AuthScreen = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: '',
    confirmPassword: ''
  });

  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
  const API = `${BACKEND_URL}/api`;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (!formData.email || !formData.password) {
      setError('Kérlek töltsd ki az összes mezőt!');
      setLoading(false);
      return;
    }

    if (!isLogin) {
      if (!formData.username) {
        setError('Kérlek add meg a felhasználóneved!');
        setLoading(false);
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('A jelszavak nem egyeznek!');
        setLoading(false);
        return;
      }
      if (formData.password.length < 6) {
        setError('A jelszónak legalább 6 karakter hosszúnak kell lennie!');
        setLoading(false);
        return;
      }
    }

    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const body = isLogin 
        ? { email: formData.email, password: formData.password }
        : { email: formData.email, password: formData.password, username: formData.username };

      const response = await fetch(`${API}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Hiba történt');
      }

      // Save token and user
      localStorage.setItem('yugioh_token', data.access_token);
      localStorage.setItem('yugioh_account', JSON.stringify(data.user));
      
      onAuthSuccess(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center p-4">
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(40)].map((_, i) => (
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

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <MillenniumLogo />
          <h1 
            className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-500 drop-shadow-[0_0_20px_rgba(234,179,8,0.7)] mt-4"
            style={{ fontFamily: 'Arial Black, sans-serif', letterSpacing: '2px' }}
          >
            YU-GI-OH!
          </h1>
          <span className="text-sm text-yellow-400 tracking-[0.3em] drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]">
            MAGYARORSZÁG
          </span>
        </div>

        {/* Auth Card */}
        <div className="bg-[#0a0a12]/80 backdrop-blur-sm border border-yellow-400/30 rounded-2xl p-8 shadow-[0_0_30px_rgba(234,179,8,0.15)]">
          {/* Tabs */}
          <div className="flex mb-8 bg-black/30 rounded-lg p-1">
            <button
              onClick={() => { setIsLogin(true); setError(''); }}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                isLogin 
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <LogIn className="w-4 h-4" />
              Bejelentkezés
            </button>
            <button
              onClick={() => { setIsLogin(false); setError(''); }}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                !isLogin 
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              Regisztráció
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-3 bg-red-500/20 border border-red-500/50 rounded-lg flex items-center gap-2 text-red-400">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username (only for register) */}
            {!isLogin && (
              <div>
                <label className="block text-gray-400 text-sm mb-2">Felhasználónév</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="pl. YamiYugi"
                    className="w-full bg-black/30 border border-yellow-400/30 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 focus:shadow-[0_0_10px_rgba(234,179,8,0.3)] transition-all"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-gray-400 text-sm mb-2">Email cím</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="pelda@email.com"
                  className="w-full bg-black/30 border border-yellow-400/30 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 focus:shadow-[0_0_10px_rgba(234,179,8,0.3)] transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-400 text-sm mb-2">Jelszó</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full bg-black/30 border border-yellow-400/30 rounded-lg pl-10 pr-12 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 focus:shadow-[0_0_10px_rgba(234,179,8,0.3)] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-yellow-400 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password (only for register) */}
            {!isLogin && (
              <div>
                <label className="block text-gray-400 text-sm mb-2">Jelszó megerősítése</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full bg-black/30 border border-yellow-400/30 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 focus:shadow-[0_0_10px_rgba(234,179,8,0.3)] transition-all"
                  />
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-300 hover:to-orange-400 rounded-lg text-black font-bold text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(234,179,8,0.4)] hover:shadow-[0_0_30px_rgba(234,179,8,0.6)] flex items-center justify-center gap-2"
            >
              {loading ? (
                <span className="animate-pulse">Betöltés...</span>
              ) : (
                <>
                  {isLogin ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                  {isLogin ? 'Bejelentkezés' : 'Regisztráció'}
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-gray-500 text-xs mt-6">
            {isLogin ? 'Még nincs fiókod?' : 'Már van fiókod?'}{' '}
            <button
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
              className="text-yellow-400 hover:text-yellow-300 underline"
            >
              {isLogin ? 'Regisztrálj itt!' : 'Jelentkezz be!'}
            </button>
          </p>
        </div>

        {/* Premium teaser */}
        <div className="mt-6 text-center">
          <p className="text-gray-500 text-sm">
            🌟 <span className="text-yellow-400">Prémium</span> előfizetéssel reklámmentesen nézhetsz!
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;

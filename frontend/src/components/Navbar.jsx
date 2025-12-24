import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, ChevronDown, Eye } from 'lucide-react';
import { navItems } from '../data/mockData';

// Custom Millennium Eye Logo Component
const MillenniumLogo = () => (
  <div className="relative w-10 h-10 flex items-center justify-center">
    {/* Outer glow */}
    <div className="absolute inset-0 bg-yellow-400/30 rounded-full blur-md animate-pulse" />
    {/* Eye symbol */}
    <svg viewBox="0 0 100 100" className="w-9 h-9 relative z-10 drop-shadow-[0_0_10px_rgba(234,179,8,0.8)]">
      {/* Pyramid background */}
      <polygon 
        points="50,5 95,90 5,90" 
        fill="url(#goldGradient)" 
        stroke="#fbbf24" 
        strokeWidth="2"
      />
      {/* Eye of Horus */}
      <ellipse cx="50" cy="55" rx="20" ry="12" fill="#0a0a12" />
      <ellipse cx="50" cy="55" rx="12" ry="8" fill="#eab308" />
      <circle cx="50" cy="55" r="5" fill="#0a0a12" />
      <circle cx="52" cy="53" r="2" fill="#fff" />
      {/* Eye decorations */}
      <path d="M30 55 Q25 70 35 75" stroke="#eab308" strokeWidth="2" fill="none" />
      <path d="M70 55 Q75 70 65 75" stroke="#eab308" strokeWidth="2" fill="none" />
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

const Navbar = ({ onSearch, user, onSwitchProfile }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const profileMenuRef = useRef(null);
  const hideMenuTimeout = useRef(null);

  // Handle profile menu with delay
  const handleProfileEnter = () => {
    if (hideMenuTimeout.current) {
      clearTimeout(hideMenuTimeout.current);
      hideMenuTimeout.current = null;
    }
    setShowProfileMenu(true);
  };

  const handleProfileLeave = () => {
    hideMenuTimeout.current = setTimeout(() => {
      setShowProfileMenu(false);
    }, 500); // 500ms delay
  };
  const profileMenuTimeout = useRef(null);

  const handleProfileMouseEnter = () => {
    if (profileMenuTimeout.current) {
      clearTimeout(profileMenuTimeout.current);
    }
    setShowProfileMenu(true);
  };

  const handleProfileMouseLeave = () => {
    profileMenuTimeout.current = setTimeout(() => {
      setShowProfileMenu(false);
    }, 400); // 400ms delay before hiding
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-[#0a0a12]' : 'bg-gradient-to-b from-black/90 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-12 py-3">
        {/* Left Section */}
        <div className="flex items-center gap-6">
          {/* Yu-Gi-Oh! Logo with Millennium Eye */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <MillenniumLogo />
            <div className="flex flex-col leading-none">
              <span 
                className="text-xl md:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-500 drop-shadow-[0_0_15px_rgba(234,179,8,0.6)] group-hover:drop-shadow-[0_0_25px_rgba(234,179,8,0.9)] transition-all duration-300" 
                style={{ fontFamily: 'Arial Black, sans-serif', letterSpacing: '1px' }}
              >
                YU-GI-OH!
              </span>
              <span className="text-[10px] md:text-xs text-yellow-400 tracking-[0.2em] drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]">
                MAGYARORSZÁG
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-5">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="text-sm text-gray-200 hover:text-yellow-400 transition-colors duration-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <div className="md:hidden relative">
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="flex items-center gap-1 text-sm text-white"
            >
              Böngészés <ChevronDown className={`w-4 h-4 transition-transform ${showMobileMenu ? 'rotate-180' : ''}`} />
            </button>
            {showMobileMenu && (
              <div className="absolute top-full left-0 mt-2 bg-black/95 border border-yellow-400/30 rounded-sm py-2 min-w-[200px]">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-400"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            {showSearch ? (
              <form onSubmit={handleSearchSubmit} className="flex items-center">
                <div className="flex items-center bg-black/80 border border-yellow-400 px-2 py-1">
                  <Search className="w-5 h-5 text-yellow-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Sorozatok, epizódok..."
                    className="bg-transparent text-white text-sm px-2 py-1 w-48 md:w-64 outline-none placeholder-gray-400"
                    autoFocus
                    onBlur={() => !searchQuery && setShowSearch(false)}
                  />
                </div>
              </form>
            ) : (
              <button onClick={() => setShowSearch(true)}>
                <Search className="w-5 h-5 text-white hover:text-yellow-400 transition-colors" />
              </button>
            )}
          </div>

          {/* Notifications */}
          <button className="relative">
            <Bell className="w-5 h-5 text-white hover:text-yellow-400 transition-colors" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full text-[10px] flex items-center justify-center text-black font-bold">
              3
            </span>
          </button>

          {/* Profile */}
          <div
            className="relative"
            onMouseEnter={() => setShowProfileMenu(true)}
            onMouseLeave={() => setShowProfileMenu(false)}
          >
            <button className="flex items-center gap-1 group">
              {user && user.avatar ? (
                <div className="relative">
                  <div className="absolute inset-0 bg-yellow-400/30 rounded blur group-hover:bg-yellow-400/50 transition-all" />
                  <img 
                    src={user.avatar} 
                    alt={user.username}
                    className="relative w-8 h-8 rounded object-cover border-2 border-yellow-400/50 group-hover:border-yellow-400 transition-all"
                  />
                </div>
              ) : (
                <div className="w-8 h-8 rounded bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-[0_0_10px_rgba(234,179,8,0.5)]">
                  <Eye className="w-5 h-5 text-black" />
                </div>
              )}
              <ChevronDown className={`w-4 h-4 text-white transition-transform duration-300 ${showProfileMenu ? 'rotate-180' : ''}`} />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-[#0a0a12]/95 backdrop-blur-sm border border-yellow-400/30 rounded-lg py-2 shadow-[0_0_20px_rgba(234,179,8,0.2)]">
                {user && (
                  <div className="px-4 py-3 border-b border-yellow-400/30">
                    <div className="flex items-center gap-3">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.username} className="w-10 h-10 rounded object-cover border border-yellow-400/50" />
                      ) : (
                        <div className="w-10 h-10 rounded bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                          <Eye className="w-6 h-6 text-black" />
                        </div>
                      )}
                      <div>
                        <p className="text-white font-semibold drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">{user.username}</p>
                        <p className="text-xs drop-shadow-[0_0_8px_currentColor]" style={{ color: user.color }}>Lv.{user.level} - {user.title}</p>
                      </div>
                    </div>
                  </div>
                )}
                <button 
                  onClick={onSwitchProfile}
                  className="w-full px-4 py-2 text-sm text-gray-300 hover:text-yellow-400 hover:bg-yellow-400/10 text-left flex items-center gap-2 transition-all"
                >
                  <Eye className="w-4 h-4" />
                  Profil váltás
                </button>
                <button className="w-full px-4 py-2 text-sm text-gray-300 hover:text-yellow-400 hover:bg-yellow-400/10 text-left transition-all">
                  Kedvencek
                </button>
                <button className="w-full px-4 py-2 text-sm text-gray-300 hover:text-yellow-400 hover:bg-yellow-400/10 text-left transition-all">
                  Súgóközpont
                </button>
                <div className="border-t border-yellow-400/30 mt-2 pt-2">
                  <button 
                    onClick={onSwitchProfile}
                    className="w-full px-4 py-2 text-sm text-gray-300 hover:text-yellow-400 hover:bg-yellow-400/10 text-left transition-all"
                  >
                    Kijelentkezés
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

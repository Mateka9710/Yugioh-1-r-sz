import React, { useState, useEffect } from 'react';
import { Search, Bell, ChevronDown, Star } from 'lucide-react';
import { navItems, profiles } from '../data/mockData';

const Navbar = ({ onSearch, user, onSwitchProfile }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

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
          {/* Yu-Gi-Oh! Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="relative">
              <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 absolute -top-1 -right-1" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl md:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500" style={{ fontFamily: 'Arial Black, sans-serif' }}>
                YU-GI-OH!
              </span>
              <span className="text-[10px] md:text-xs text-yellow-400 tracking-wider">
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
            <button className="flex items-center gap-1">
              {user && user.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.username}
                  className="w-8 h-8 rounded object-cover border border-yellow-400/30"
                />
              ) : (
                <div className="w-8 h-8 rounded bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                  <Star className="w-5 h-5 text-black fill-black" />
                </div>
              )}
              <ChevronDown className={`w-4 h-4 text-white transition-transform duration-300 ${showProfileMenu ? 'rotate-180' : ''}`} />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-black/95 border border-yellow-400/30 rounded-sm py-2">
                {user && (
                  <div className="px-4 py-3 border-b border-yellow-400/30">
                    <div className="flex items-center gap-3">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.username} className="w-10 h-10 rounded object-cover" />
                      ) : (
                        <div className="w-10 h-10 rounded bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                          <Star className="w-6 h-6 text-black fill-black" />
                        </div>
                      )}
                      <div>
                        <p className="text-white font-semibold">{user.username}</p>
                        <p className="text-xs" style={{ color: user.color }}>Lv.{user.level} - {user.title}</p>
                      </div>
                    </div>
                  </div>
                )}
                <button 
                  onClick={onSwitchProfile}
                  className="w-full px-4 py-2 text-sm text-gray-300 hover:text-yellow-400 text-left flex items-center gap-2"
                >
                  <Star className="w-4 h-4" />
                  Profil váltás
                </button>
                <button className="w-full px-4 py-2 text-sm text-gray-300 hover:text-yellow-400 text-left">
                  Kedvencek
                </button>
                <button className="w-full px-4 py-2 text-sm text-gray-300 hover:text-yellow-400 text-left">
                  Súgóközpont
                </button>
                <div className="border-t border-yellow-400/30 mt-2 pt-2">
                  <button 
                    onClick={onSwitchProfile}
                    className="w-full px-4 py-2 text-sm text-gray-300 hover:text-yellow-400 text-left"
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

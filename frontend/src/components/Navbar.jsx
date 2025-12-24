import React, { useState, useEffect } from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';
import { navItems, profiles } from '../data/mockData';

const Navbar = ({ onSearch }) => {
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
        isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-12 py-3">
        {/* Left Section */}
        <div className="flex items-center gap-6">
          {/* Netflix Logo */}
          <svg
            viewBox="0 0 111 30"
            className="h-6 md:h-7 fill-[#e50914] cursor-pointer"
            aria-hidden="true"
          >
            <g>
              <path d="M105.06233,14.2806261 L110.999156,30 C109.249227,29.7497422 107.500234,29.4366498 105.718437,29.1172491 L102.374168,20.4128498 L98.9371075,28.5765951 C97.2499498,28.3498797 95.5## placeholder,27.9820498 93.9,27.6098086 L99.9931682,14.2806261 L94.0,0 L98.9460499,0 L102.266,8.10175242 L105.718437,0 L110.999156,0 L105.06233,14.2806261 Z M90.4686,0 L## placeholder,30 L## placeholder,30 L## placeholder,0 L90.4686,0 Z M81.0,0 L81.0,26.6725498 L69.9831,0 L63.9912,0 L63.9912,30 L69.9831,30 L69.9831,4.16201498 L80.81,30 L87.0,30 L87.0,0 L81.0,0 Z M60.75,0 L60.75,30 L54.75,30 L54.75,0 L60.75,0 Z M51.2,0 L36.75,0 L36.75,30 L42.75,30 L42.75,19.0 L50.1,19.0 L50.1,13.2 L42.75,13.2 L42.75,5.7 L51.2,5.7 L51.2,0 Z M27.1,0 L27.1,30 L33.15,30 L33.15,0 L27.1,0 Z M18.15,0 L0,0 L0,30 L6.0,30 L6.0,5.7 L12.15,5.7 L12.15,30 L18.15,30 L18.15,5.7 L24.15,5.7 L24.15,0 L18.15,0 Z"></path>
            </g>
          </svg>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-5">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="text-sm text-gray-200 hover:text-gray-400 transition-colors duration-300"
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
              <div className="absolute top-full left-0 mt-2 bg-black/95 border border-gray-700 rounded-sm py-2 min-w-[200px]">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-800"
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
                <div className="flex items-center bg-black/80 border border-white px-2 py-1">
                  <Search className="w-5 h-5 text-white" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Címek, emberek, műfajok"
                    className="bg-transparent text-white text-sm px-2 py-1 w-48 md:w-64 outline-none placeholder-gray-400"
                    autoFocus
                    onBlur={() => !searchQuery && setShowSearch(false)}
                  />
                </div>
              </form>
            ) : (
              <button onClick={() => setShowSearch(true)}>
                <Search className="w-5 h-5 text-white hover:text-gray-300 transition-colors" />
              </button>
            )}
          </div>

          {/* Notifications */}
          <button className="relative">
            <Bell className="w-5 h-5 text-white hover:text-gray-300 transition-colors" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#e50914] rounded-full text-[10px] flex items-center justify-center text-white">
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
              <img
                src={profiles[0].avatar}
                alt="Profile"
                className="w-8 h-8 rounded"
              />
              <ChevronDown className={`w-4 h-4 text-white transition-transform duration-300 ${showProfileMenu ? 'rotate-180' : ''}`} />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-black/95 border border-gray-700 rounded-sm py-2">
                {profiles.map((profile) => (
                  <button
                    key={profile.id}
                    className="flex items-center gap-3 w-full px-4 py-2 hover:underline"
                  >
                    <img src={profile.avatar} alt={profile.name} className="w-8 h-8 rounded" />
                    <span className="text-sm text-white">{profile.name}</span>
                  </button>
                ))}
                <div className="border-t border-gray-700 mt-2 pt-2">
                  <button className="w-full px-4 py-2 text-sm text-gray-300 hover:underline text-left">
                    Profil kezelése
                  </button>
                  <button className="w-full px-4 py-2 text-sm text-gray-300 hover:underline text-left">
                    Fiók
                  </button>
                  <button className="w-full px-4 py-2 text-sm text-gray-300 hover:underline text-left">
                    Súgóközpont
                  </button>
                  <div className="border-t border-gray-700 mt-2 pt-2">
                    <button className="w-full px-4 py-2 text-sm text-gray-300 hover:underline text-left">
                      Kijelentkezés a Netflixből
                    </button>
                  </div>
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

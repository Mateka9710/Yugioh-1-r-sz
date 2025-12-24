import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Eye } from 'lucide-react';

// Custom Millennium Eye Logo Component
const MillenniumLogoSmall = () => (
  <div className="relative w-7 h-7 flex items-center justify-center">
    <div className="absolute inset-0 bg-yellow-400/20 rounded-full blur-sm" />
    <svg viewBox="0 0 100 100" className="w-6 h-6 relative z-10 drop-shadow-[0_0_8px_rgba(234,179,8,0.6)]">
      <polygon 
        points="50,5 95,90 5,90" 
        fill="url(#goldGradient3)" 
        stroke="#fbbf24" 
        strokeWidth="2"
      />
      <ellipse cx="50" cy="55" rx="20" ry="12" fill="#0a0a12" />
      <ellipse cx="50" cy="55" rx="12" ry="8" fill="#eab308" />
      <circle cx="50" cy="55" r="5" fill="#0a0a12" />
      <defs>
        <linearGradient id="goldGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

const Footer = () => {
  const footerLinks = [
    ['Rólunk', 'Kapcsolat', 'Adatvédelem', 'Felhasználási feltételek'],
    ['GYIK', 'Súgó', 'Szolgáltatások', 'Cookie beállítások'],
    ['Sorozatok', 'Kártyák', 'Játékok', 'Események'],
  ];

  return (
    <footer className="bg-[#0a0a12] text-gray-500 px-4 md:px-12 py-12 mt-12 border-t border-yellow-400/20">
      <div className="max-w-5xl mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-6">
          <MillenniumLogoSmall />
          <span 
            className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]"
            style={{ fontFamily: 'Arial Black, sans-serif' }}
          >
            YU-GI-OH!
          </span>
          <span className="text-xs text-yellow-400 drop-shadow-[0_0_5px_rgba(234,179,8,0.4)]">MAGYARORSZÁG</span>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-6 mb-6">
          <a href="#" className="hover:text-yellow-400 transition-colors">
            <Facebook className="w-5 h-5" />
          </a>
          <a href="#" className="hover:text-yellow-400 transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" className="hover:text-yellow-400 transition-colors">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="https://www.youtube.com/user/OfficialYuGiOh" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">
            <Youtube className="w-5 h-5" />
          </a>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {footerLinks.map((column, colIndex) => (
            <div key={colIndex} className="space-y-3">
              {column.map((link, linkIndex) => (
                <a
                  key={linkIndex}
                  href="#"
                  className="block text-sm hover:text-yellow-400 hover:underline transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="border-t border-yellow-400/20 pt-6 mt-6">
          <p className="text-xs text-gray-600 leading-relaxed">
            Yu-Gi-Oh! és minden kapcsolódó karakter és tartalom a Kazuki Takahashi, Shueisha, 
            Konami és a kapcsolódó jogtuljdonosok védjegye. Ez egy nem hivatalos rajongói 
            projekt oktatási célra.
          </p>
          <p className="text-xs text-gray-600 mt-2">
            © {new Date().getFullYear()} Yu-Gi-Oh! Magyarország - Rajongói Projekt
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

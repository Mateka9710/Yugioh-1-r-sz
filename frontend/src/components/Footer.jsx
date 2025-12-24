import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Star } from 'lucide-react';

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
          <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
          <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
            YU-GI-OH!
          </span>
          <span className="text-xs text-yellow-400">MAGYARORSZÁG</span>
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

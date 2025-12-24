import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const footerLinks = [
    ['Hangbemutató és felirat', 'Média központ', 'Adatvédelem', 'Lépj kapcsolatba velünk'],
    ['Ajándékkártyák', 'Befektetői kapcsolatok', 'Jogi megjegyzések', 'Sebesebb'],
    ['Súgóközpont', 'Állások', 'Cookie beállítások', 'Összes jogfenntartva'],
    ['Fiók', 'Netflix Shop', 'Vállalati információk', 'Garanciavállalások'],
  ];

  return (
    <footer className="bg-[#141414] text-gray-500 px-4 md:px-12 py-12 mt-12">
      <div className="max-w-5xl mx-auto">
        {/* Social Icons */}
        <div className="flex items-center gap-6 mb-6">
          <a href="#" className="hover:text-white transition-colors">
            <Facebook className="w-6 h-6" />
          </a>
          <a href="#" className="hover:text-white transition-colors">
            <Instagram className="w-6 h-6" />
          </a>
          <a href="#" className="hover:text-white transition-colors">
            <Twitter className="w-6 h-6" />
          </a>
          <a href="#" className="hover:text-white transition-colors">
            <Youtube className="w-6 h-6" />
          </a>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {footerLinks.map((column, colIndex) => (
            <div key={colIndex} className="space-y-3">
              {column.map((link, linkIndex) => (
                <a
                  key={linkIndex}
                  href="#"
                  className="block text-sm hover:underline hover:text-gray-300 transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Service Code Button */}
        <button className="px-4 py-2 border border-gray-500 text-sm hover:text-white hover:border-white transition-colors mb-6">
          Szolgáltatáskód
        </button>

        {/* Copyright */}
        <p className="text-xs">
          © 1997-{new Date().getFullYear()} Netflix Clone. Ez egy oktatási célú projekt.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

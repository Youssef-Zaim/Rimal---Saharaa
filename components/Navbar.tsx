import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Mission', href: '#solution' },
    { name: 'Plans', href: '#pricing' },
    { name: 'News', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
            <div className="text-3xl font-bold text-orange-600 tracking-tight">
            Rimal<span className="text-indigo-900">.</span>
            </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium hover:text-orange-600 transition-colors relative group ${
                isScrolled ? 'text-gray-700' : 'text-gray-800'
              }`}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 transition-all group-hover:w-full"></span>
            </a>
          ))}
          <a
            href="#download"
            className="bg-gradient-to-r from-orange-600 to-amber-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:opacity-95 transition-all transform hover:-translate-y-0.5 text-sm"
          >
            GET THE APP
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-700 hover:text-orange-600 focus:outline-none"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl shadow-xl absolute top-full left-0 w-full py-6 px-6 flex flex-col space-y-6 border-t border-gray-100">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-800 text-lg font-medium hover:text-orange-600 text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#download"
            className="bg-orange-600 text-center text-white px-6 py-4 rounded-full font-bold shadow-lg mx-4"
            onClick={() => setMobileMenuOpen(false)}
          >
            GET THE APP
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
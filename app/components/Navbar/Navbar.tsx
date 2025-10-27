'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 20);
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Shop', href: '#shop' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-1'
          : 'bg-transparent py-2'
      }`}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16 sm:h-18 md:h-20'>
          {/* Logo */}
          <div className='flex-shrink-0'>
            <a
              href='#home'
              className='flex items-center space-x-2 group'
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <div className='w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-gradient-to-br from-orange-600 to-red-700 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-orange-500/50'>
                <span className='text-white font-bold text-lg sm:text-xl md:text-2xl'>
                  M
                </span>
              </div>
              <span
                className={`text-lg sm:text-xl md:text-2xl font-bold transition-all duration-300 transform group-hover:translate-x-1 ${
                  isScrolled ? 'text-gray-800' : 'text-white'
                }`}
              >
                MithilaArtistry
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className='hidden md:flex items-center space-x-1 lg:space-x-2'>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`group px-3 lg:px-4 py-2 rounded-full text-sm lg:text-base font-medium transition-all duration-300 hover:bg-white/10 ${
                  isScrolled
                    ? 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <span className='relative inline-flex items-center'>
                  {link.name}
                  <ChevronRight className='w-3.5 h-3.5 ml-0.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300' />
                </span>
              </a>
            ))}
            <a
              href='#login'
              className={`group relative inline-flex items-center px-4 lg:px-6 py-2 lg:py-2.5 text-sm lg:text-base font-semibold rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                isScrolled
                  ? 'bg-gradient-to-r from-orange-600 via-rose-600 to-purple-600 text-white shadow-md hover:shadow-orange-500/50'
                  : 'bg-white/15 backdrop-blur-sm text-white border border-white/30 hover:bg-white/25'
              }`}
            >
              <span className='relative z-[1] inline-flex items-center justify-center gap-2'>
                Login / Sign up
                <div className='absolute inset-0 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-all duration-300 hover:bg-white/10 ${
              isScrolled
                ? 'text-gray-800 hover:bg-gray-100'
                : 'text-white hover:bg-white/10'
            }`}
            aria-label='Toggle menu'
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen
            ? 'max-h-[400px] border-t border-gray-200'
            : 'max-h-0'
        }`}
      >
        <div
          className={`bg-white/95 backdrop-blur-md px-4 py-6 space-y-4 shadow-lg transform transition-all duration-300 ${
            isMobileMenuOpen
              ? 'translate-y-0 opacity-100'
              : '-translate-y-10 opacity-0'
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className='group flex items-center w-full px-4 py-2.5 text-gray-700 hover:text-orange-600 font-medium rounded-xl transition-all duration-300 hover:bg-orange-50'
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className='relative inline-flex items-center'>
                {link.name}
                <ChevronRight className='w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300' />
              </span>
            </a>
          ))}
          <div className='pt-2'>
            <a
              href='#login'
              className='group block w-full text-center px-6 py-3 bg-gradient-to-r from-orange-600 via-rose-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-orange-500/50 transform hover:scale-[1.02] active:scale-98 transition-all duration-300'
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className='relative z-[1] inline-flex items-center justify-center gap-2'>
                Login / Sign up
                <ChevronRight className='w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300' />
              </span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

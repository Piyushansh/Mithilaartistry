'use client';

import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Sparkles,
  ShoppingBag,
  Palette,
  Heart,
} from 'lucide-react';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id='home'
      className='relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950 to-rose-950'
    >
      {/* Animated Geometric Pattern Background */}
      <div className='absolute inset-0 opacity-20'>
        <svg
          className='absolute inset-0 w-full h-full'
          xmlns='http://www.w3.org/2000/svg'
        >
          <defs>
            <pattern
              id='mithila-pattern'
              x='0'
              y='0'
              width='120'
              height='120'
              patternUnits='userSpaceOnUse'
            >
              <path
                d='M60 10 L90 40 L60 70 L30 40 Z'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                className='text-orange-400'
                opacity='0.5'
              />
              <circle
                cx='60'
                cy='40'
                r='8'
                fill='currentColor'
                className='text-amber-400'
                opacity='0.6'
              />
              <path
                d='M40 80 L50 90 L60 80 L70 90 L80 80'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                className='text-pink-400'
                opacity='0.4'
              />
              <circle
                cx='20'
                cy='20'
                r='3'
                fill='currentColor'
                className='text-yellow-400'
              />
              <circle
                cx='100'
                cy='20'
                r='3'
                fill='currentColor'
                className='text-rose-400'
              />
              <circle
                cx='20'
                cy='100'
                r='3'
                fill='currentColor'
                className='text-purple-400'
              />
              <circle
                cx='100'
                cy='100'
                r='3'
                fill='currentColor'
                className='text-orange-400'
              />
            </pattern>
          </defs>
          <rect width='100%' height='100%' fill='url(#mithila-pattern)'>
            <animateTransform
              attributeName='transform'
              type='translate'
              from='0 0'
              to='120 120'
              dur='30s'
              repeatCount='indefinite'
            />
          </rect>
        </svg>
      </div>

      {/* Dynamic Gradient Orbs */}
      <div
        className='absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-br from-orange-500/30 to-pink-500/30 rounded-full blur-3xl animate-pulse'
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      ></div>
      <div
        className='absolute bottom-1/4 right-1/4 w-72 h-72 md:w-[28rem] md:h-[28rem] bg-gradient-to-br from-purple-500/30 to-amber-500/30 rounded-full blur-3xl animate-pulse'
        style={{
          animationDelay: '1s',
          transform: `translateY(${-scrollY * 0.15}px)`,
        }}
      ></div>
      <div
        className='absolute top-1/2 left-1/2 w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-rose-500/20 to-yellow-500/20 rounded-full blur-3xl animate-pulse'
        style={{ animationDelay: '2s' }}
      ></div>

      {/* Decorative Corner Borders - Cultural Touch */}
      <div className='absolute top-0 left-0 w-24 h-24 md:w-40 md:h-40 border-l-4 border-t-4 border-amber-400/40'></div>
      <div className='absolute top-0 left-0 w-16 h-16 md:w-24 md:h-24 border-l-2 border-t-2 border-orange-400/60 m-2 md:m-4'></div>
      <div className='absolute bottom-0 right-0 w-24 h-24 md:w-40 md:h-40 border-r-4 border-b-4 border-rose-400/40'></div>
      <div className='absolute bottom-0 right-0 w-16 h-16 md:w-24 md:h-24 border-r-2 border-b-2 border-pink-400/60 m-2 md:m-4'></div>

      {/* Main Content */}
      <div className='relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20'>
        {/* Premium Badge */}
        <div className='flex justify-center mt-20 sm:mt-16 md:mt-8 mb-6 md:mb-8 opacity-0 animate-fade-in-up'>
          <div className='inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 md:py-3 rounded-full bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-pink-500/20 backdrop-blur-xl border border-white/20 shadow-2xl'>
            <Sparkles className='text-amber-300 w-3.5 h-3.5 sm:w-4 md:w-5 sm:h-4 md:h-5 animate-pulse' />
            <span className='text-white font-semibold text-[10px] sm:text-xs md:text-sm tracking-wider'>
              AUTHENTIC MITHILA ARTISTRY
            </span>
            <Sparkles
              className='text-pink-300 w-3.5 h-3.5 sm:w-4 md:w-5 sm:h-4 md:h-5 animate-pulse'
              style={{ animationDelay: '0.5s' }}
            />
          </div>
        </div>

        {/* Main Heading */}
        <div className='text-center mb-8 md:mb-12'>
          <h1
            className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white mb-4 md:mb-6 leading-tight opacity-0 animate-fade-in-up'
            style={{ animationDelay: '0.2s' }}
          >
            <span className='block mb-2'>Where</span>
            <span className='block relative inline-block'>
              <span className='bg-gradient-to-r from-amber-400 via-orange-400 to-pink-400 bg-clip-text text-transparent'>
                Tradition Meets
              </span>
              <svg
                className='absolute -bottom-2 left-0 w-full h-3 md:h-4'
                viewBox='0 0 300 12'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M2 6C50 2, 100 10, 150 6C200 2, 250 10, 298 6'
                  stroke='url(#gradient)'
                  strokeWidth='3'
                  strokeLinecap='round'
                />
                <defs>
                  <linearGradient
                    id='gradient'
                    x1='0%'
                    y1='0%'
                    x2='100%'
                    y2='0%'
                  >
                    <stop offset='0%' stopColor='#fbbf24' />
                    <stop offset='50%' stopColor='#fb923c' />
                    <stop offset='100%' stopColor='#f472b6' />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span className='block mt-3 md:mt-4 bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 bg-clip-text text-transparent'>
              Innovation
            </span>
          </h1>

          <p
            className='text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed opacity-0 animate-fade-in-up px-4'
            style={{ animationDelay: '0.4s' }}
          >
            Experience the timeless beauty of{' '}
            <span className='text-amber-400 font-semibold'>
              handcrafted Mithila art
            </span>{' '}
            reimagined for the modern world. Each piece is a celebration of{' '}
            <span className='text-orange-400 font-semibold'>heritage</span>,{' '}
            <span className='text-pink-400 font-semibold'>culture</span>, and{' '}
            <span className='text-purple-400 font-semibold'>artistry</span>.
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className='flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 mb-12 md:mb-16 opacity-0 animate-fade-in-up px-4'
          style={{ animationDelay: '0.6s' }}
        >
          <button className='group relative w-full sm:w-auto overflow-hidden px-6 md:px-8 py-3 md:py-4 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 text-white font-bold text-sm md:text-base shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105 active:scale-95'>
            <span className='relative z-10 flex items-center justify-center gap-2'>
              <ShoppingBag className='w-4 h-4 md:w-5 md:h-5 group-hover:rotate-12 transition-transform' />
              <span>Shop Collection</span>
              <ArrowRight className='w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform' />
            </span>
            <div className='absolute inset-0 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
            <div className='absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700'></div>
          </button>

          <button className='group w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 rounded-full bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-bold text-sm md:text-base hover:bg-white hover:text-purple-900 transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl'>
            <span className='flex items-center justify-center gap-2'>
              <Palette className='w-4 h-4 md:w-5 md:h-5 group-hover:rotate-12 transition-transform' />
              <span>Explore Gallery</span>
            </span>
          </button>
        </div>

        {/* Stats Grid */}
        <div
          className='grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto px-4 opacity-0 animate-fade-in-up'
          style={{ animationDelay: '0.8s' }}
        >
          <div className='group relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-6 md:p-8 hover:border-amber-400/50 transition-all duration-300 hover:-translate-y-2 shadow-xl hover:shadow-2xl'>
            <div className='absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-amber-500/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500'></div>
            <div className='relative'>
              <div className='flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 mb-4 group-hover:rotate-12 transition-transform'>
                <Sparkles className='w-5 h-5 md:w-6 md:h-6 text-white' />
              </div>
              <div className='text-3xl md:text-4xl lg:text-5xl font-black text-white mb-2 group-hover:scale-110 transition-transform'>
                500+
              </div>
              <div className='text-sm md:text-base text-gray-300 font-medium'>
                Unique Handcrafted Products
              </div>
              <div className='w-12 md:w-16 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mt-4 rounded-full'></div>
            </div>
          </div>

          <div className='group relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-6 md:p-8 hover:border-pink-400/50 transition-all duration-300 hover:-translate-y-2 shadow-xl hover:shadow-2xl'>
            <div className='absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-pink-500/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500'></div>
            <div className='relative'>
              <div className='flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 mb-4 group-hover:rotate-12 transition-transform'>
                <Palette className='w-5 h-5 md:w-6 md:h-6 text-white' />
              </div>
              <div className='text-3xl md:text-4xl lg:text-5xl font-black text-white mb-2 group-hover:scale-110 transition-transform'>
                50+
              </div>
              <div className='text-sm md:text-base text-gray-300 font-medium'>
                Master Mithila Artists
              </div>
              <div className='w-12 md:w-16 h-1 bg-gradient-to-r from-pink-400 to-rose-500 mt-4 rounded-full'></div>
            </div>
          </div>

          <div className='group relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-6 md:p-8 hover:border-purple-400/50 transition-all duration-300 hover:-translate-y-2 shadow-xl hover:shadow-2xl'>
            <div className='absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500'></div>
            <div className='relative'>
              <div className='flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 mb-4 group-hover:rotate-12 transition-transform'>
                <Heart className='w-5 h-5 md:w-6 md:h-6 text-white' />
              </div>
              <div className='text-3xl md:text-4xl lg:text-5xl font-black text-white mb-2 group-hover:scale-110 transition-transform'>
                1000+
              </div>
              <div className='text-sm md:text-base text-gray-300 font-medium'>
                Delighted Customers
              </div>
              <div className='w-12 md:w-16 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mt-4 rounded-full'></div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div
          className='mt-12 md:mt-16 flex flex-wrap items-center justify-center gap-4 md:gap-8 text-gray-400 text-xs md:text-sm opacity-0 animate-fade-in-up px-4'
          style={{ animationDelay: '1s' }}
        >
          <div className='flex items-center gap-2'>
            <div className='w-2 h-2 rounded-full bg-green-400 animate-pulse'></div>
            <span>100% Authentic</span>
          </div>
          <div className='hidden sm:block w-px h-4 bg-gray-600'></div>
          <div className='flex items-center gap-2'>
            <div
              className='w-2 h-2 rounded-full bg-blue-400 animate-pulse'
              style={{ animationDelay: '0.3s' }}
            ></div>
            <span>Free Shipping</span>
          </div>
          <div className='hidden sm:block w-px h-4 bg-gray-600'></div>
          <div className='flex items-center gap-2'>
            <div
              className='w-2 h-2 rounded-full bg-amber-400 animate-pulse'
              style={{ animationDelay: '0.6s' }}
            ></div>
            <span>Handcrafted Quality</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className='absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in-up'
        style={{ animationDelay: '1.2s' }}
      >
        <div className='flex flex-col items-center gap-2 text-white/60 hover:text-white/90 transition-colors cursor-pointer'>
          <span className='text-xs md:text-sm font-medium tracking-wider'>
            SCROLL
          </span>
          <div className='w-6 h-10 md:w-7 md:h-12 border-2 border-white/40 rounded-full flex items-start justify-center p-2'>
            <div className='w-1 h-2 bg-white/60 rounded-full animate-bounce'></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;

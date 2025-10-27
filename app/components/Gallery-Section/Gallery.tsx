'use client';

import React, { useState } from 'react';
import { X, Sparkles, Maximize2 } from 'lucide-react';

interface GalleryImage {
  id: number;
  src: string;
  title: string;
  category: string;
}

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const images: GalleryImage[] = [
    {
      id: 1,
      src: '/Images/sareesilk.jpg',
      title: 'Silk Saree with Traditional Patterns',
      category: 'Patterns',
    },
    {
      id: 2,
      src: '/Images/SilkDupatta.webp',
      title: 'Traditional Silk Dupatta',
      category: 'Details',
    },
    {
      id: 3,
      src: '/Images/Wallpainting.jpg',
      title: 'Mithila Wall Art',
      category: 'Paintings',
    },
    {
      id: 4,
      src: '/Images/handbag.jpg',
      title: 'Handcrafted Handbag',
      category: 'Patterns',
    },
    {
      id: 5,
      src: '/Images/Suit.jpg',
      title: 'Designer Suit Collection',
      category: 'Details',
    },
    {
      id: 6,
      src: '/Images/pag.jpg',
      title: 'Traditional Pag Headwear',
      category: 'Paintings',
    },
    {
      id: 7,
      src: '/Images/Img-1.png',
      title: 'Artistic Motifs',
      category: 'Patterns',
    },
    {
      id: 8,
      src: '/Images/Wallpainting.jpg',
      title: 'Hand-Painted Wall Art',
      category: 'Details',
    },
  ];

  const filters = ['All', 'Paintings', 'Patterns', 'Details'];

  const filteredImages =
    activeFilter === 'All'
      ? images
      : images.filter((img) => img.category === activeFilter);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Paintings':
        return 'from-purple-500 to-indigo-600';
      case 'Patterns':
        return 'from-orange-500 to-rose-600';
      case 'Details':
        return 'from-emerald-500 to-teal-600';
      default:
        return 'from-amber-500 to-orange-600';
    }
  };

  return (
    <section
      id='gallery'
      className='relative py-16 md:py-24 lg:py-32 overflow-hidden'
    >
      {/* Vibrant Multi-Layer Background */}
      <div className='absolute inset-0 bg-gradient-to-br from-violet-950 via-fuchsia-900 to-orange-900'></div>
      <div className='absolute inset-0 bg-gradient-to-tl from-blue-600/30 via-transparent to-pink-600/30'></div>
      <div className='absolute inset-0 bg-gradient-to-tr from-amber-600/20 via-transparent to-purple-600/20'></div>

      {/* Complex Animated Mandala Pattern */}
      <div className='absolute inset-0 opacity-10'>
        <svg
          className='absolute inset-0 w-full h-full'
          xmlns='http://www.w3.org/2000/svg'
        >
          <defs>
            <pattern
              id='mandala-pattern'
              x='0'
              y='0'
              width='180'
              height='180'
              patternUnits='userSpaceOnUse'
            >
              <circle
                cx='90'
                cy='90'
                r='70'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                className='text-white'
                opacity='0.4'
              />
              <circle
                cx='90'
                cy='90'
                r='60'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
                className='text-white'
                opacity='0.3'
              />
              <path
                d='M90 30 L100 70 L140 70 L110 95 L120 135 L90 110 L60 135 L70 95 L40 70 L80 70 Z'
                fill='currentColor'
                className='text-white'
                opacity='0.3'
              />
              <path
                d='M90 50 L110 90 L90 130 L70 90 Z'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                className='text-white'
                opacity='0.4'
              />
              <path
                d='M90 20 Q 95 25 90 30 Q 85 25 90 20'
                fill='currentColor'
                className='text-white'
                opacity='0.3'
              />
              <path
                d='M160 90 Q 155 85 150 90 Q 155 95 160 90'
                fill='currentColor'
                className='text-white'
                opacity='0.3'
              />
              <path
                d='M90 160 Q 85 155 90 150 Q 95 155 90 160'
                fill='currentColor'
                className='text-white'
                opacity='0.3'
              />
              <path
                d='M20 90 Q 25 95 30 90 Q 25 85 20 90'
                fill='currentColor'
                className='text-white'
                opacity='0.3'
              />
              <circle
                cx='25'
                cy='25'
                r='4'
                fill='currentColor'
                className='text-white'
                opacity='0.5'
              />
              <circle
                cx='155'
                cy='25'
                r='4'
                fill='currentColor'
                className='text-white'
                opacity='0.5'
              />
              <circle
                cx='25'
                cy='155'
                r='4'
                fill='currentColor'
                className='text-white'
                opacity='0.5'
              />
              <circle
                cx='155'
                cy='155'
                r='4'
                fill='currentColor'
                className='text-white'
                opacity='0.5'
              />
              <path
                d='M0 90 Q 45 80 90 90 T 180 90'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
                className='text-white'
                opacity='0.25'
              />
            </pattern>
          </defs>
          <rect width='100%' height='100%' fill='url(#mandala-pattern)'>
            <animateTransform
              attributeName='transform'
              type='translate'
              from='0 0'
              to='180 180'
              dur='50s'
              repeatCount='indefinite'
            />
          </rect>
        </svg>
      </div>

      {/* Floating Gradient Orbs */}
      <div className='absolute top-20 left-10 w-56 h-56 md:w-80 md:h-80 bg-gradient-to-br from-fuchsia-400/30 to-pink-600/30 rounded-full blur-3xl animate-float'></div>
      <div className='absolute top-40 right-16 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-br from-violet-400/25 to-purple-600/25 rounded-full blur-3xl animate-float-delayed'></div>
      <div
        className='absolute bottom-32 left-1/4 w-72 h-72 md:w-[28rem] md:h-[28rem] bg-gradient-to-br from-orange-400/30 to-amber-600/30 rounded-full blur-3xl animate-float'
        style={{ animationDelay: '2s' }}
      ></div>
      <div
        className='absolute bottom-20 right-1/3 w-60 h-60 md:w-[22rem] md:h-[22rem] bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-full blur-3xl animate-float-delayed'
        style={{ animationDelay: '1.5s' }}
      ></div>
      <div className='absolute top-1/2 left-1/2 w-48 h-48 md:w-72 md:h-72 bg-gradient-to-br from-rose-400/25 to-pink-600/25 rounded-full blur-3xl animate-pulse'></div>

      {/* Decorative Border Elements */}
      <div className='absolute top-0 left-0 w-40 h-40 md:w-56 md:h-56 border-l-4 border-t-4 border-fuchsia-400/40 rounded-tl-3xl'></div>
      <div className='absolute top-0 left-0 w-24 h-24 md:w-32 md:h-32 border-l-2 border-t-2 border-pink-300/60 m-4 md:m-6 rounded-tl-2xl'></div>
      <div className='absolute bottom-0 right-0 w-40 h-40 md:w-56 md:h-56 border-r-4 border-b-4 border-orange-400/40 rounded-br-3xl'></div>
      <div className='absolute bottom-0 right-0 w-24 h-24 md:w-32 md:h-32 border-r-2 border-b-2 border-amber-300/60 m-4 md:m-6 rounded-br-2xl'></div>

      {/* Sparkle Effects */}
      <div className='absolute top-1/4 right-1/4 w-4 h-4 bg-white rounded-full animate-pulse opacity-70 shadow-lg shadow-white/50'></div>
      <div
        className='absolute top-1/3 left-1/4 w-3 h-3 bg-fuchsia-300 rounded-full animate-pulse opacity-60'
        style={{ animationDelay: '0.7s' }}
      ></div>
      <div
        className='absolute bottom-1/3 right-1/3 w-3 h-3 bg-orange-300 rounded-full animate-pulse opacity-60'
        style={{ animationDelay: '1.2s' }}
      ></div>
      <div
        className='absolute bottom-1/4 left-1/5 w-4 h-4 bg-violet-300 rounded-full animate-pulse opacity-70 shadow-lg shadow-violet-300/50'
        style={{ animationDelay: '1.8s' }}
      ></div>

      <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Section Header */}
        <div className='text-center mb-12 md:mb-16 lg:mb-20'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 mb-6 shadow-2xl'>
            <Sparkles className='w-4 h-4 text-fuchsia-300 animate-pulse' />
            <span className='text-white font-bold text-xs md:text-sm uppercase tracking-wider'>
              Our Artistry
            </span>
          </div>

          <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 md:mb-6 drop-shadow-2xl'>
            <span className='block mb-2'>Explore Our</span>
            <span className='bg-gradient-to-r from-fuchsia-300 via-pink-300 to-orange-300 bg-clip-text text-transparent'>
              Art Gallery
            </span>
          </h2>

          <p className='text-base md:text-lg lg:text-xl text-white/95 max-w-3xl mx-auto leading-relaxed drop-shadow-lg'>
            Discover the intricate details and vibrant colors of{' '}
            <span className='font-semibold text-fuchsia-300'>
              authentic Mithila art
            </span>
          </p>
        </div>

        {/* Filter Buttons */}
        <div className='flex flex-wrap justify-center gap-3 md:gap-4 mb-12 md:mb-16'>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`group relative overflow-hidden px-6 md:px-8 py-3 md:py-3.5 rounded-full font-bold text-sm md:text-base transition-all transform hover:scale-105 active:scale-95 shadow-xl ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-fuchsia-500 via-pink-500 to-orange-500 text-white shadow-fuchsia-500/50'
                  : 'bg-white/15 backdrop-blur-xl text-white border-2 border-white/30 hover:bg-white/25'
              }`}
            >
              <span className='relative z-10 flex items-center gap-2'>
                {activeFilter === filter && (
                  <Sparkles className='w-4 h-4 animate-pulse' />
                )}
                {filter}
              </span>
              {activeFilter === filter && (
                <div className='absolute inset-0 bg-white/20 animate-pulse'></div>
              )}
            </button>
          ))}
        </div>

        {/* Gallery Grid - Masonry Style */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6'>
          {filteredImages.map((image, index) => {
            const isLarge = index % 4 === 0 || index % 4 === 3;
            return (
              <div
                key={image.id}
                className={`group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-fuchsia-500/30 transition-all duration-500 cursor-pointer transform hover:-translate-y-2 hover:scale-[1.02] ${
                  isLarge
                    ? 'sm:col-span-1 lg:col-span-2 lg:row-span-2'
                    : 'sm:col-span-1'
                }`}
                onClick={() => setSelectedImage(image)}
              >
                {/* Image Container */}
                <div
                  className={`relative overflow-hidden bg-gradient-to-br from-purple-900 to-pink-900 ${
                    isLarge ? 'aspect-square' : 'aspect-[4/3]'
                  }`}
                >
                  <div
                    className='absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2'
                    style={{ backgroundImage: `url(${image.src})` }}
                  ></div>

                  {/* Gradient Overlay */}
                  <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500'></div>

                  {/* Hover Content */}
                  <div className='absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500'>
                    <div className='w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-2xl border-2 border-white/30'>
                      <Maximize2 className='text-white w-8 h-8 md:w-10 md:h-10' />
                    </div>
                    <p className='text-white text-xs md:text-sm font-semibold uppercase tracking-wider'>
                      Click to View
                    </p>
                  </div>

                  {/* Info Overlay - Always Visible */}
                  <div className='absolute bottom-0 left-0 right-0 p-4 md:p-6 transform translate-y-0 group-hover:translate-y-0 transition-transform duration-500'>
                    <div className='bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-2xl'>
                      <p className='text-white text-base md:text-lg font-bold mb-1 drop-shadow-lg'>
                        {image.title}
                      </p>
                      <div className='flex items-center gap-2'>
                        <div
                          className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${getCategoryColor(
                            image.category
                          )}`}
                        ></div>
                        <p className='text-white/90 text-xs md:text-sm font-medium'>
                          {image.category}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className='absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500'>
                    <div
                      className={`px-4 py-2 rounded-full bg-gradient-to-r ${getCategoryColor(
                        image.category
                      )} shadow-xl`}
                    >
                      <span className='text-xs font-bold text-white uppercase tracking-wider'>
                        {image.category}
                      </span>
                    </div>
                  </div>

                  {/* Decorative Corner */}
                  <div className='absolute top-0 left-0 w-20 h-20 md:w-24 md:h-24 border-l-4 border-t-4 border-white/30 rounded-tl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
                </div>

                {/* Animated Border */}
                <div className='absolute inset-0 rounded-3xl border-4 border-transparent group-hover:border-fuchsia-400/30 transition-all duration-500 pointer-events-none'></div>
              </div>
            );
          })}
        </div>

        {/* View More Section */}
        <div className='text-center mt-12 md:mt-16'>
          <button className='group relative overflow-hidden inline-flex items-center gap-3 px-8 md:px-12 py-4 md:py-5 bg-gradient-to-r from-fuchsia-600 via-pink-600 to-orange-600 text-white rounded-full font-bold text-base md:text-lg shadow-2xl hover:shadow-fuchsia-500/50 transition-all transform hover:scale-105 active:scale-95'>
            <span className='relative z-10'>View All Artworks</span>
            <Sparkles
              size={22}
              className='relative z-10 group-hover:rotate-12 transition-transform'
            />
            <div className='absolute inset-0 bg-gradient-to-r from-orange-600 via-rose-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
            <div className='absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700'></div>
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className='fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in'
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button */}
          <button
            className='absolute top-4 right-4 md:top-6 md:right-6 w-12 h-12 md:w-14 md:h-14 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center hover:bg-white/20 transition-all z-20 border-2 border-white/30 group'
            onClick={() => setSelectedImage(null)}
          >
            <X className='text-white w-6 h-6 md:w-7 md:h-7 group-hover:rotate-90 transition-transform' />
          </button>

          {/* Image Container */}
          <div
            className='relative max-w-5xl w-full animate-scale-in'
            onClick={(e) => e.stopPropagation()}
          >
            <div className='relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20'>
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className='w-full h-auto'
              />
            </div>

            {/* Image Info */}
            <div className='mt-6 md:mt-8 text-center bg-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/20'>
              <div className='flex items-center justify-center gap-3 mb-4'>
                <div
                  className={`h-2 w-2 rounded-full bg-gradient-to-r ${getCategoryColor(
                    selectedImage.category
                  )}`}
                ></div>
                <span className='text-white/70 text-sm md:text-base font-semibold uppercase tracking-wider'>
                  {selectedImage.category}
                </span>
              </div>
              <h3 className='text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2 drop-shadow-2xl'>
                {selectedImage.title}
              </h3>
              <p className='text-white/80 text-sm md:text-base'>
                Click outside to close
              </p>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-30px) scale(1.05);
          }
        }

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-40px) scale(1.08);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-float {
          animation: float 8s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 10s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }

        .animate-scale-in {
          animation: scale-in 0.4s ease-out;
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

export default Gallery;

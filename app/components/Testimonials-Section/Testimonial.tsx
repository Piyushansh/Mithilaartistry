'use client';

import React, { useState, useEffect } from 'react';
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Heart,
  Award,
  Users,
} from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  review: string;
  avatar: string;
  product: string;
}

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Priya Sharma',
      location: 'Mumbai, Maharashtra',
      rating: 5,
      review:
        "Absolutely stunning! The Madhubani saree I purchased is a work of art. The colors are vibrant, and the handwork is impeccable. I received so many compliments at my friend's wedding. MithilaArtistry has a customer for life!",
      avatar: 'https://i.pravatar.cc/150?img=1',
      product: 'Madhubani Silk Saree',
    },
    {
      id: 2,
      name: 'Anjali Patel',
      location: 'Ahmedabad, Gujarat',
      rating: 5,
      review:
        "I ordered a dupatta and a handbag, and both exceeded my expectations. The traditional art combined with modern design is perfect. The quality is top-notch, and I love that I'm supporting local artisans. Highly recommend!",
      avatar: 'https://i.pravatar.cc/150?img=5',
      product: 'Handpainted Dupatta & Handbag',
    },
    {
      id: 3,
      name: 'Kavita Reddy',
      location: 'Hyderabad, Telangana',
      rating: 5,
      review:
        'The wall painting I bought is the centerpiece of my living room. Every guest asks where I got it from. The intricate details and authentic Mithila style are breathtaking. Fast delivery and beautiful packaging too!',
      avatar: 'https://i.pravatar.cc/150?img=9',
      product: 'Mithila Wall Painting',
    },
    {
      id: 4,
      name: 'Meera Joshi',
      location: 'Pune, Maharashtra',
      rating: 5,
      review:
        'I gifted a designer suit set to my sister, and she absolutely loved it! The embroidery is exquisite, and the fabric quality is excellent. MithilaArtistry offers authentic traditional art in contemporary products. Will definitely order again!',
      avatar: 'https://i.pravatar.cc/150?img=10',
      product: 'Designer Suit Set',
    },
  ];

  const nextTestimonial = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const prevTestimonial = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex(
        (prev) => (prev - 1 + testimonials.length) % testimonials.length
      );
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 6000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className='relative py-16 md:py-24 lg:py-32 overflow-hidden'>
      {/* Vibrant Multi-Layer Background */}
      <div className='absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-rose-950'></div>
      <div className='absolute inset-0 bg-gradient-to-tl from-amber-600/30 via-transparent to-rose-600/30'></div>
      <div className='absolute inset-0 bg-gradient-to-tr from-orange-600/20 via-transparent to-pink-600/20'></div>

      {/* Complex Lotus Pattern */}
      <div className='absolute inset-0 opacity-8'>
        <svg
          className='absolute inset-0 w-full h-full'
          xmlns='http://www.w3.org/2000/svg'
        >
          <defs>
            <pattern
              id='lotus-pattern'
              x='0'
              y='0'
              width='200'
              height='200'
              patternUnits='userSpaceOnUse'
            >
              {/* Lotus Flower */}
              <path
                d='M100 80 Q 110 70 115 80 Q 110 90 100 85 Z'
                fill='currentColor'
                className='text-white'
                opacity='0.3'
              />
              <path
                d='M100 80 Q 90 70 85 80 Q 90 90 100 85 Z'
                fill='currentColor'
                className='text-white'
                opacity='0.3'
              />
              <path
                d='M100 85 Q 110 75 120 85 Q 110 95 100 90 Z'
                fill='currentColor'
                className='text-white'
                opacity='0.25'
              />
              <path
                d='M100 85 Q 90 75 80 85 Q 90 95 100 90 Z'
                fill='currentColor'
                className='text-white'
                opacity='0.25'
              />
              <circle
                cx='100'
                cy='85'
                r='5'
                fill='currentColor'
                className='text-white'
                opacity='0.4'
              />

              {/* Decorative Circle */}
              <circle
                cx='100'
                cy='100'
                r='60'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
                className='text-white'
                opacity='0.2'
              />
              <circle
                cx='100'
                cy='100'
                r='50'
                fill='none'
                stroke='currentColor'
                strokeWidth='1'
                className='text-white'
                opacity='0.15'
              />

              {/* Corner Elements */}
              <path
                d='M20 20 L30 30 M170 20 L180 30 M20 180 L30 170 M170 180 L180 170'
                stroke='currentColor'
                strokeWidth='2'
                className='text-white'
                opacity='0.3'
              />
              <circle
                cx='20'
                cy='20'
                r='3'
                fill='currentColor'
                className='text-white'
                opacity='0.4'
              />
              <circle
                cx='180'
                cy='20'
                r='3'
                fill='currentColor'
                className='text-white'
                opacity='0.4'
              />
              <circle
                cx='20'
                cy='180'
                r='3'
                fill='currentColor'
                className='text-white'
                opacity='0.4'
              />
              <circle
                cx='180'
                cy='180'
                r='3'
                fill='currentColor'
                className='text-white'
                opacity='0.4'
              />

              {/* Wave Border */}
              <path
                d='M0 100 Q 50 90 100 100 T 200 100'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
                className='text-white'
                opacity='0.2'
              />
            </pattern>
          </defs>
          <rect width='100%' height='100%' fill='url(#lotus-pattern)'>
            <animateTransform
              attributeName='transform'
              type='translate'
              from='0 0'
              to='200 200'
              dur='60s'
              repeatCount='indefinite'
            />
          </rect>
        </svg>
      </div>

      {/* Floating Gradient Orbs */}
      <div className='absolute top-20 left-10 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-br from-amber-400/30 to-orange-600/30 rounded-full blur-3xl animate-float'></div>
      <div className='absolute top-40 right-16 w-72 h-72 md:w-[28rem] md:h-[28rem] bg-gradient-to-br from-rose-400/25 to-pink-600/25 rounded-full blur-3xl animate-float-delayed'></div>
      <div
        className='absolute bottom-32 left-1/4 w-80 h-80 md:w-[32rem] md:h-[32rem] bg-gradient-to-br from-orange-400/30 to-amber-600/30 rounded-full blur-3xl animate-float'
        style={{ animationDelay: '2s' }}
      ></div>
      <div
        className='absolute bottom-20 right-1/3 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-br from-pink-400/25 to-rose-600/25 rounded-full blur-3xl animate-float-delayed'
        style={{ animationDelay: '1.5s' }}
      ></div>
      <div className='absolute top-1/2 left-1/2 w-56 h-56 md:w-80 md:h-80 bg-gradient-to-br from-purple-400/20 to-rose-600/20 rounded-full blur-3xl animate-pulse'></div>

      {/* Decorative Border Elements */}
      <div className='absolute top-0 left-0 w-40 h-40 md:w-56 md:h-56 border-l-4 border-t-4 border-amber-400/40 rounded-tl-3xl'></div>
      <div className='absolute top-0 left-0 w-24 h-24 md:w-32 md:h-32 border-l-2 border-t-2 border-orange-300/60 m-4 md:m-6 rounded-tl-2xl'></div>
      <div className='absolute bottom-0 right-0 w-40 h-40 md:w-56 md:h-56 border-r-4 border-b-4 border-rose-400/40 rounded-br-3xl'></div>
      <div className='absolute bottom-0 right-0 w-24 h-24 md:w-32 md:h-32 border-r-2 border-b-2 border-pink-300/60 m-4 md:m-6 rounded-br-2xl'></div>

      {/* Sparkle Effects */}
      <div className='absolute top-1/4 right-1/4 w-4 h-4 bg-white rounded-full animate-pulse opacity-70 shadow-lg shadow-white/50'></div>
      <div
        className='absolute top-1/3 left-1/4 w-3 h-3 bg-amber-300 rounded-full animate-pulse opacity-60'
        style={{ animationDelay: '0.7s' }}
      ></div>
      <div
        className='absolute bottom-1/3 right-1/3 w-3 h-3 bg-orange-300 rounded-full animate-pulse opacity-60'
        style={{ animationDelay: '1.2s' }}
      ></div>
      <div
        className='absolute bottom-1/4 left-1/5 w-4 h-4 bg-rose-300 rounded-full animate-pulse opacity-70 shadow-lg shadow-rose-300/50'
        style={{ animationDelay: '1.8s' }}
      ></div>

      <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Section Header */}
        <div className='text-center mb-12 md:mb-16 lg:mb-20'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 mb-6 shadow-2xl'>
            <Heart className='w-4 h-4 text-amber-300 animate-pulse' />
            <span className='text-white font-bold text-xs md:text-sm uppercase tracking-wider'>
              Customer Reviews
            </span>
          </div>

          <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 md:mb-6 drop-shadow-2xl'>
            <span className='block mb-2'>What Our</span>
            <span className='bg-gradient-to-r from-amber-300 via-orange-300 to-rose-300 bg-clip-text text-transparent'>
              Customers Say
            </span>
          </h2>

          <p className='text-base md:text-lg lg:text-xl text-white/95 max-w-3xl mx-auto leading-relaxed drop-shadow-lg'>
            Real stories from{' '}
            <span className='font-semibold text-amber-300'>
              happy customers
            </span>{' '}
            who love our handcrafted Mithila art
          </p>
        </div>

        {/* Main Testimonial Card */}
        <div className='relative max-w-5xl mx-auto mb-12 md:mb-16'>
          <div className='relative bg-white/10 backdrop-blur-2xl rounded-3xl md:rounded-[2.5rem] shadow-2xl border border-white/20 p-6 md:p-10 lg:p-16 overflow-hidden'>
            {/* Decorative Quote Icons */}
            <div className='absolute top-6 left-6 md:top-10 md:left-10 opacity-20'>
              <Quote size={60} className='text-amber-300 md:w-20 md:h-20' />
            </div>
            <div className='absolute bottom-6 right-6 md:bottom-10 md:right-10 opacity-20 rotate-180'>
              <Quote size={60} className='text-rose-300 md:w-20 md:h-20' />
            </div>

            {/* Content */}
            <div
              className={`relative z-10 transition-all duration-500 ${
                isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
              }`}
            >
              {/* Rating Stars */}
              <div className='flex justify-center mb-6 md:mb-8 gap-1 md:gap-2'>
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <div key={i} className='relative'>
                    <Star
                      className='text-yellow-400 fill-yellow-400 w-6 h-6 md:w-8 md:h-8 animate-pulse'
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  </div>
                ))}
              </div>

              {/* Review Text */}
              <p className='text-base md:text-xl lg:text-2xl text-white text-center leading-relaxed mb-8 md:mb-12 font-medium drop-shadow-lg italic px-4'>
                "{currentTestimonial.review}"
              </p>

              {/* Customer Info */}
              <div className='flex flex-col items-center'>
                <div className='relative mb-4 md:mb-6'>
                  <div className='absolute inset-0 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full blur-lg opacity-60 animate-pulse'></div>
                  <img
                    src={currentTestimonial.avatar}
                    alt={currentTestimonial.name}
                    className='relative w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-white shadow-2xl object-cover'
                  />
                  <div className='absolute -bottom-2 -right-2 w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-amber-500 to-rose-600 rounded-full flex items-center justify-center border-2 border-white shadow-lg'>
                    <Sparkles className='w-4 h-4 md:w-5 md:h-5 text-white' />
                  </div>
                </div>

                <h4 className='text-xl md:text-2xl font-black text-white mb-2 drop-shadow-lg'>
                  {currentTestimonial.name}
                </h4>
                <p className='text-sm md:text-base text-white/80 mb-4 drop-shadow-md flex items-center gap-2'>
                  <span className='w-1.5 h-1.5 bg-amber-400 rounded-full'></span>
                  {currentTestimonial.location}
                </p>

                <div className='inline-block bg-white/20 backdrop-blur-xl px-4 md:px-6 py-2 md:py-3 rounded-full border border-white/30 shadow-xl'>
                  <p className='text-xs md:text-sm text-white font-bold flex items-center gap-2'>
                    <Award className='w-4 h-4 text-amber-300' />
                    Purchased: {currentTestimonial.product}
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Gradient Blobs */}
            <div className='absolute -top-20 -right-20 w-40 h-40 md:w-60 md:h-60 bg-gradient-to-br from-amber-400/30 to-rose-500/30 rounded-full blur-3xl'></div>
            <div className='absolute -bottom-20 -left-20 w-40 h-40 md:w-60 md:h-60 bg-gradient-to-br from-orange-400/30 to-pink-500/30 rounded-full blur-3xl'></div>
          </div>

          {/* Navigation Controls */}
          <div className='flex justify-center items-center gap-4 md:gap-6 mt-8 md:mt-10'>
            <button
              onClick={prevTestimonial}
              disabled={isAnimating}
              className='group w-12 h-12 md:w-14 md:h-14 bg-white/20 backdrop-blur-xl rounded-full shadow-2xl flex items-center justify-center hover:bg-white/30 transition-all transform hover:scale-110 active:scale-95 border-2 border-white/30 disabled:opacity-50'
            >
              <ChevronLeft className='text-white w-6 h-6 md:w-7 md:h-7 group-hover:-translate-x-1 transition-transform' />
            </button>

            {/* Dots Indicator */}
            <div className='flex gap-2 md:gap-3'>
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (!isAnimating && index !== currentIndex) {
                      setIsAnimating(true);
                      setCurrentIndex(index);
                      setTimeout(() => setIsAnimating(false), 500);
                    }
                  }}
                  className={`transition-all ${
                    index === currentIndex
                      ? 'w-10 md:w-12 h-3 md:h-4 bg-gradient-to-r from-amber-400 to-rose-500 shadow-lg shadow-amber-500/50'
                      : 'w-3 md:w-4 h-3 md:h-4 bg-white/30 hover:bg-white/50'
                  } rounded-full`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              disabled={isAnimating}
              className='group w-12 h-12 md:w-14 md:h-14 bg-white/20 backdrop-blur-xl rounded-full shadow-2xl flex items-center justify-center hover:bg-white/30 transition-all transform hover:scale-110 active:scale-95 border-2 border-white/30 disabled:opacity-50'
            >
              <ChevronRight className='text-white w-6 h-6 md:w-7 md:h-7 group-hover:translate-x-1 transition-transform' />
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8 max-w-5xl mx-auto'>
          {[
            {
              icon: Star,
              value: '4.9/5',
              label: 'Average Rating',
              color: 'from-yellow-400 to-orange-500',
            },
            {
              icon: Users,
              value: '1000+',
              label: 'Happy Customers',
              color: 'from-amber-400 to-rose-500',
            },
            {
              icon: Heart,
              value: '500+',
              label: '5-Star Reviews',
              color: 'from-pink-400 to-rose-500',
            },
            {
              icon: Award,
              value: '98%',
              label: 'Satisfaction Rate',
              color: 'from-emerald-400 to-green-500',
            },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className='group relative bg-white/10 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl border border-white/20 hover:bg-white/15 transition-all hover:-translate-y-2'
              >
                <div className='flex flex-col items-center text-center'>
                  <div
                    className={`w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br ${stat.color} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xl`}
                  >
                    <Icon className='w-6 h-6 md:w-7 md:h-7 text-white' />
                  </div>
                  <div className='text-3xl md:text-4xl lg:text-5xl font-black text-white mb-2 drop-shadow-lg group-hover:scale-110 transition-transform'>
                    {stat.value}
                  </div>
                  <div className='text-xs md:text-sm text-white/80 font-medium'>
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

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

        .animate-float {
          animation: float 8s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 10s ease-in-out infinite;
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

export default Testimonials;

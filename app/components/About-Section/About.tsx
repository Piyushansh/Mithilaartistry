'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Heart,
  Users,
  Palette,
  Award,
  Sparkles,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';

const About: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: Heart,
      title: 'Handcrafted with Love',
      description:
        'Every piece is made with dedication by skilled artisans from Bihar',
      color: 'from-rose-500 to-pink-600',
      bgColor: 'bg-rose-50',
    },
    {
      icon: Palette,
      title: 'Traditional Art Form',
      description:
        'Preserving ancient Madhubani painting techniques passed through generations',
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50',
    },
    {
      icon: Users,
      title: 'Empowering Artists',
      description:
        'Supporting local communities and providing sustainable livelihoods',
      color: 'from-purple-500 to-indigo-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description:
        'Using natural dyes and authentic materials for lasting beauty',
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'bg-emerald-50',
    },
  ];

  const stats = [
    { value: '25+', label: 'Years of Heritage', icon: Award },
    { value: '200+', label: 'Artisan Partners', icon: Users },
    { value: '5000+', label: 'Happy Customers', icon: Heart },
    { value: '100%', label: 'Authentic Art', icon: CheckCircle2 },
  ];

  return (
    <section
      id='about'
      className='relative py-16 md:py-24 lg:py-32 overflow-hidden'
    >
      {/* Vibrant Multi-Color Gradient Background */}
      <div className='absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600'></div>
      <div className='absolute inset-0 bg-gradient-to-tl from-cyan-500/40 via-blue-500/30 to-transparent'></div>
      <div className='absolute inset-0 bg-gradient-to-tr from-rose-500/30 via-transparent to-amber-500/40'></div>

      {/* Animated Wave Pattern */}
      <div className='absolute inset-0 opacity-20'>
        <svg
          className='absolute inset-0 w-full h-full'
          xmlns='http://www.w3.org/2000/svg'
        >
          <defs>
            <pattern
              id='wave-pattern'
              x='0'
              y='0'
              width='200'
              height='200'
              patternUnits='userSpaceOnUse'
            >
              <path
                d='M 0 100 Q 50 80 100 100 T 200 100'
                fill='none'
                stroke='currentColor'
                strokeWidth='3'
                className='text-white'
                opacity='0.4'
              />
              <path
                d='M 0 120 Q 50 100 100 120 T 200 120'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                className='text-white'
                opacity='0.3'
              />
              <circle
                cx='100'
                cy='100'
                r='15'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                className='text-white'
                opacity='0.5'
              />
              <path
                d='M 50 50 L 70 70 M 130 130 L 150 150'
                stroke='currentColor'
                strokeWidth='3'
                className='text-white'
                opacity='0.4'
                strokeLinecap='round'
              />
              <circle
                cx='50'
                cy='50'
                r='5'
                fill='currentColor'
                className='text-white'
                opacity='0.6'
              />
              <circle
                cx='150'
                cy='150'
                r='5'
                fill='currentColor'
                className='text-white'
                opacity='0.6'
              />
            </pattern>
          </defs>
          <rect width='100%' height='100%' fill='url(#wave-pattern)'>
            <animateTransform
              attributeName='transform'
              type='translate'
              from='0 0'
              to='200 200'
              dur='35s'
              repeatCount='indefinite'
            />
          </rect>
        </svg>
      </div>

      {/* Colorful Geometric Shapes Floating */}
      <div className='absolute top-10 left-5 w-40 h-40 md:w-56 md:h-56'>
        <div className='w-full h-full bg-gradient-to-br from-cyan-300 to-blue-500 rounded-full opacity-25 blur-2xl animate-float'></div>
      </div>
      <div className='absolute top-32 right-10 w-48 h-48 md:w-72 md:h-72'>
        <div
          className='w-full h-full bg-gradient-to-br from-yellow-300 to-orange-500 opacity-30 blur-3xl animate-float-delayed'
          style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
        ></div>
      </div>
      <div className='absolute bottom-40 left-1/4 w-56 h-56 md:w-80 md:h-80'>
        <div
          className='w-full h-full bg-gradient-to-br from-pink-400 to-rose-600 rounded-full opacity-25 blur-3xl animate-float'
          style={{ animationDelay: '1.5s' }}
        ></div>
      </div>
      <div className='absolute bottom-20 right-1/4 w-44 h-44 md:w-64 md:h-64'>
        <div
          className='w-full h-full bg-gradient-to-br from-emerald-400 to-teal-600 opacity-30 blur-2xl animate-float-delayed'
          style={{
            clipPath:
              'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
          }}
        ></div>
      </div>
      <div className='absolute top-1/2 right-10 w-36 h-36 md:w-52 md:h-52'>
        <div className='w-full h-full bg-gradient-to-br from-violet-400 to-purple-600 rounded-full opacity-20 blur-2xl animate-pulse'></div>
      </div>
      <div className='absolute top-2/3 left-10 w-32 h-32 md:w-48 md:h-48'>
        <div
          className='w-full h-full bg-gradient-to-br from-fuchsia-400 to-pink-600 opacity-25 blur-2xl animate-float'
          style={{
            clipPath:
              'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            animationDelay: '2s',
          }}
        ></div>
      </div>

      {/* Sparkle Effects */}
      <div className='absolute top-1/4 left-1/5 w-4 h-4 bg-white rounded-full animate-pulse opacity-70 shadow-lg shadow-white/50'></div>
      <div
        className='absolute top-1/3 right-1/4 w-3 h-3 bg-yellow-200 rounded-full animate-pulse opacity-60'
        style={{ animationDelay: '0.7s' }}
      ></div>
      <div
        className='absolute bottom-1/3 left-1/3 w-3 h-3 bg-cyan-200 rounded-full animate-pulse opacity-60'
        style={{ animationDelay: '1.2s' }}
      ></div>
      <div
        className='absolute bottom-1/4 right-1/5 w-4 h-4 bg-pink-200 rounded-full animate-pulse opacity-70 shadow-lg shadow-pink-200/50'
        style={{ animationDelay: '1.8s' }}
      ></div>

      {/* Decorative Border Lines */}
      <div className='absolute top-0 left-0 w-40 h-40 md:w-56 md:h-56 border-l-4 border-t-4 border-cyan-300/50 rounded-tl-3xl'></div>
      <div className='absolute top-0 left-0 w-24 h-24 md:w-32 md:h-32 border-l-2 border-t-2 border-blue-200/70 m-4 rounded-tl-2xl'></div>
      <div className='absolute bottom-0 right-0 w-40 h-40 md:w-56 md:h-56 border-r-4 border-b-4 border-rose-300/50 rounded-br-3xl'></div>
      <div className='absolute bottom-0 right-0 w-24 h-24 md:w-32 md:h-32 border-r-2 border-b-2 border-pink-200/70 m-4 rounded-br-2xl'></div>

      <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Section Header */}
        <div className='text-center mb-12 md:mb-20'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 mb-6 shadow-2xl'>
            <Sparkles className='w-4 h-4 text-cyan-200 animate-pulse' />
            <span className='text-white font-bold text-xs md:text-sm uppercase tracking-wider'>
              Our Story
            </span>
          </div>

          <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 md:mb-6 drop-shadow-2xl'>
            <span className='block mb-2'>Where Ancient</span>
            <span className='bg-gradient-to-r from-cyan-200 via-blue-200 to-purple-200 bg-clip-text text-transparent'>
              Art Meets Purpose
            </span>
          </h2>

          <p className='text-base md:text-lg lg:text-xl text-white/95 max-w-3xl mx-auto leading-relaxed drop-shadow-lg'>
            Preserving centuries of Mithila heritage while empowering artisan
            communities
          </p>
        </div>

        {/* Main Content Grid */}
        <div className='grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center mb-16 md:mb-24'>
          {/* Image Section with Creative Layout */}
          <div className='relative order-2 lg:order-1'>
            <div className='relative'>
              {/* Main Image Container */}
              <div className='relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl'>
                <div className='absolute inset-0 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 p-1 rounded-3xl'>
                  <div className='relative w-full h-full bg-white rounded-3xl overflow-hidden'>
                    <Image
                      src='/Images/Img-1.png'
                      alt='Mithila art craftsmanship'
                      fill
                      className='object-cover'
                      priority
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-indigo-900/70 via-transparent to-transparent'></div>

                    {/* Floating Badge */}
                    <div className='absolute bottom-6 left-6 right-6'>
                      <div className='bg-white/95 backdrop-blur-xl rounded-2xl p-4 md:p-6 shadow-2xl border border-white/50'>
                        <div className='flex items-start gap-3 md:gap-4'>
                          <div className='flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg'>
                            <Palette className='w-5 h-5 md:w-6 md:h-6 text-white' />
                          </div>
                          <div>
                            <h4 className='font-bold text-sm md:text-base text-gray-900 mb-1'>
                              Heritage Artistry
                            </h4>
                            <p className='text-xs md:text-sm text-gray-600 leading-relaxed'>
                              Centuries-old Madhubani techniques preserved with
                              modern elegance
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Floating Elements */}
              <div className='absolute -top-6 -right-6 w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-cyan-300 to-blue-400 rounded-full opacity-40 blur-2xl animate-pulse'></div>
              <div
                className='absolute -bottom-6 -left-6 w-36 h-36 md:w-48 md:h-48 bg-gradient-to-br from-rose-300 to-pink-400 rounded-full opacity-40 blur-2xl animate-pulse'
                style={{ animationDelay: '1s' }}
              ></div>

              {/* Corner Decorations */}
              <div className='absolute top-0 left-0 w-16 h-16 md:w-20 md:h-20 border-l-4 border-t-4 border-cyan-300/60 rounded-tl-2xl -translate-x-3 -translate-y-3'></div>
              <div className='absolute bottom-0 right-0 w-16 h-16 md:w-20 md:h-20 border-r-4 border-b-4 border-pink-300/60 rounded-br-2xl translate-x-3 translate-y-3'></div>
            </div>
          </div>

          {/* Text Content */}
          <div className='space-y-6 md:space-y-8 order-1 lg:order-2'>
            <div>
              <h3 className='text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight mb-6 drop-shadow-lg'>
                Bringing Ancient{' '}
                <span className='text-transparent bg-gradient-to-r from-cyan-200 via-blue-200 to-purple-200 bg-clip-text'>
                  Mithila Art
                </span>{' '}
                to Modern Life
              </h3>

              <div className='space-y-4 md:space-y-5 text-sm md:text-base lg:text-lg text-white/95 leading-relaxed'>
                <p className='drop-shadow-md'>
                  MithilaArtistry was born from a passion to preserve and
                  promote the rich cultural heritage of Mithila art. Originating
                  from Bihar, this ancient art form has adorned homes for
                  centuries during festivals and celebrations.
                </p>
                <p className='drop-shadow-md'>
                  We collaborate directly with talented women artists from rural
                  Bihar, bringing their exquisite craftsmanship to contemporary
                  fashion and home décor. Each product features intricate
                  geometric patterns, vibrant colors, and symbolic motifs.
                </p>
                <p className='font-semibold text-cyan-200 drop-shadow-lg'>
                  By choosing MithilaArtistry, you're sustaining traditional art
                  forms and empowering rural artisans.
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className='grid grid-cols-2 gap-3 md:gap-4 pt-4'>
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className='bg-white/20 backdrop-blur-xl rounded-xl md:rounded-2xl p-4 md:p-6 shadow-2xl border border-white/30 hover:bg-white/30 transition-all hover:-translate-y-1'
                  >
                    <div className='flex items-center gap-2 md:gap-3 mb-2'>
                      <Icon className='w-4 h-4 md:w-5 md:h-5 text-cyan-200' />
                      <span className='text-xl sm:text-2xl md:text-3xl font-black text-white drop-shadow-lg'>
                        {stat.value}
                      </span>
                    </div>
                    <p className='text-xs md:text-sm text-white/90 font-medium'>
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Features Section - Modern Card Design */}
        <div className='relative'>
          <div className='text-center mb-10 md:mb-14'>
            <h3 className='text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4 drop-shadow-lg'>
              Why Choose{' '}
              <span className='text-transparent bg-gradient-to-r from-cyan-200 via-purple-200 to-pink-200 bg-clip-text'>
                MithilaArtistry
              </span>
            </h3>
            <p className='text-sm md:text-base lg:text-lg text-white/90 max-w-2xl mx-auto drop-shadow-md'>
              Every purchase makes a difference in preserving heritage and
              empowering communities
            </p>
          </div>

          {/* Desktop: Grid Layout */}
          <div className='hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8'>
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className='group relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl hover:shadow-cyan-500/30 transition-all duration-500 hover:-translate-y-3 border border-white/20 hover:border-white/40 overflow-hidden'
                >
                  {/* Background Gradient on Hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                  ></div>

                  <div className='relative'>
                    {/* Icon */}
                    <div
                      className={`w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-2xl`}
                    >
                      <Icon className='text-white w-8 h-8 lg:w-10 lg:h-10' />
                    </div>

                    {/* Content */}
                    <h4 className='text-xl lg:text-2xl font-bold text-white mb-3 drop-shadow-lg'>
                      {feature.title}
                    </h4>
                    <p className='text-white/90 leading-relaxed text-sm lg:text-base drop-shadow-md'>
                      {feature.description}
                    </p>

                    {/* Decorative Corner */}
                    <div className='absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity'></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile & Tablet: Interactive Carousel */}
          <div className='md:hidden space-y-4'>
            {/* Feature Cards */}
            <div className='space-y-4'>
              {features.map((feature, index) => {
                const Icon = feature.icon;
                const isActive = activeFeature === index;
                return (
                  <div
                    key={index}
                    onClick={() => setActiveFeature(index)}
                    className={`relative bg-white/15 backdrop-blur-xl rounded-2xl p-6 shadow-2xl transition-all duration-500 border-2 cursor-pointer ${
                      isActive
                        ? 'border-cyan-300 bg-white/25 shadow-cyan-500/30 scale-[1.02]'
                        : 'border-white/20 hover:border-white/30'
                    }`}
                  >
                    <div className='flex items-start gap-4'>
                      <div
                        className={`flex-shrink-0 w-14 h-14 bg-gradient-to-br ${
                          feature.color
                        } rounded-xl flex items-center justify-center transition-transform shadow-xl ${
                          isActive ? 'scale-110' : ''
                        }`}
                      >
                        <Icon className='text-white w-7 h-7' />
                      </div>
                      <div className='flex-1'>
                        <h4 className='text-lg font-bold text-white mb-2 drop-shadow-lg'>
                          {feature.title}
                        </h4>
                        <p
                          className={`text-white/90 text-sm leading-relaxed drop-shadow-md transition-all ${
                            isActive ? 'opacity-100' : 'opacity-80'
                          }`}
                        >
                          {feature.description}
                        </p>
                      </div>
                      <div
                        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          isActive
                            ? 'border-cyan-300 bg-cyan-400'
                            : 'border-white/40'
                        }`}
                      >
                        {isActive && (
                          <CheckCircle2 className='w-4 h-4 text-white' />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className='mt-16 md:mt-24 text-center'>
          <div className='bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-3xl md:rounded-[2rem] p-8 md:p-12 lg:p-16 shadow-2xl relative overflow-hidden'>
            {/* Decorative Elements */}
            <div className='absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl animate-pulse'></div>
            <div
              className='absolute bottom-0 left-0 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl animate-pulse'
              style={{ animationDelay: '1s' }}
            ></div>

            <div className='relative'>
              <Sparkles className='w-12 h-12 md:w-16 md:h-16 text-white/90 mx-auto mb-6 animate-pulse drop-shadow-xl' />
              <h3 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 md:mb-6 drop-shadow-2xl'>
                Join Our Artisan Community
              </h3>
              <p className='text-base md:text-lg lg:text-xl text-white/95 max-w-2xl mx-auto mb-8 leading-relaxed drop-shadow-lg'>
                Be part of preserving heritage, empowering artisans, and
                bringing authentic Mithila art to your life
              </p>
              <button className='group bg-white text-indigo-700 px-6 md:px-10 py-3 md:py-4 rounded-full font-bold text-sm md:text-base lg:text-lg shadow-2xl hover:shadow-white/50 transition-all hover:scale-105 active:scale-95 inline-flex items-center gap-3'>
                <span>Explore Our Collection</span>
                <TrendingUp className='w-5 h-5 group-hover:translate-x-1 transition-transform' />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotate(0deg) scale(1);
          }
          50% {
            transform: translateY(-30px) rotate(5deg) scale(1.05);
          }
        }

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0) rotate(0deg) scale(1);
          }
          50% {
            transform: translateY(-40px) rotate(-5deg) scale(1.08);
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

export default About;

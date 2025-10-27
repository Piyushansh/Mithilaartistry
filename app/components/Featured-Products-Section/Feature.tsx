'use client';

import React, { useState } from 'react';
import {
  ShoppingCart,
  Heart,
  Eye,
  Sparkles,
  Star,
  TrendingUp,
  CheckCircle,
} from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  rating: number;
  badge?: string;
}

const FeaturedProducts: React.FC = () => {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const [likedProducts, setLikedProducts] = useState<number[]>([]);

  const products: Product[] = [
    {
      id: 1,
      name: 'Madhubani Silk Saree',
      category: 'Sarees',
      price: 4999,
      image: '/Images/sareesilk.jpg',
      description:
        'Elegant silk saree with traditional fish and peacock motifs',
      rating: 4.8,
      badge: 'Bestseller',
    },
    {
      id: 2,
      name: 'Handpainted Dupatta',
      category: 'Dupattas',
      price: 1299,
      image: '/Images/SilkDupatta.webp',
      description: 'Cotton dupatta featuring vibrant Mithila patterns',
      rating: 4.6,
      badge: 'New',
    },
    {
      id: 3,
      name: 'Traditional Handbag',
      category: 'Handbags',
      price: 899,
      image: '/Images/handbag.jpg',
      description: 'Jute handbag with hand-painted Madhubani art',
      rating: 4.7,
    },
    {
      id: 4,
      name: 'Mithila Wall Painting',
      category: 'Paintings',
      price: 2499,
      image: '/Images/Wallpainting.jpg',
      description: 'Framed canvas painting depicting nature and mythology',
      rating: 4.9,
      badge: 'Featured',
    },
    {
      id: 5,
      name: 'Designer Suit Set',
      category: 'Suits',
      price: 3499,
      image: '/Images/Suit.jpg',
      description: 'Complete suit set with intricate Madhubani embroidery',
      rating: 4.5,
    },
    {
      id: 6,
      name: 'Traditional Pag',
      category: 'Headgear',
      price: 599,
      image: '/Images/pag.jpg',
      description: 'Handcrafted traditional headgear with ethnic prints',
      rating: 4.4,
    },
  ];

  const toggleLike = (productId: number) => {
    setLikedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <section
      id='shop'
      className='relative py-16 md:py-24 lg:py-32 overflow-hidden'
    >
      {/* Vibrant Multi-Layer Background */}
      <div className='absolute inset-0 bg-gradient-to-br from-rose-100 via-orange-100 to-amber-100'></div>
      <div className='absolute inset-0 bg-gradient-to-tl from-pink-200/40 via-transparent to-yellow-200/40'></div>
      <div className='absolute inset-0 bg-gradient-to-tr from-purple-200/30 via-transparent to-rose-200/30'></div>

      {/* Complex Animated Pattern Overlay */}
      <div className='absolute inset-0 opacity-[0.08]'>
        <svg
          className='absolute inset-0 w-full h-full'
          xmlns='http://www.w3.org/2000/svg'
        >
          <defs>
            <pattern
              id='product-pattern'
              x='0'
              y='0'
              width='120'
              height='120'
              patternUnits='userSpaceOnUse'
            >
              {/* Central Diamond */}
              <path
                d='M60 20 L90 50 L60 80 L30 50 Z'
                fill='none'
                stroke='currentColor'
                strokeWidth='2.5'
                className='text-orange-600'
                opacity='0.5'
              />
              <path
                d='M60 30 L80 50 L60 70 L40 50 Z'
                fill='currentColor'
                className='text-rose-600'
                opacity='0.2'
              />

              {/* Center Circle */}
              <circle
                cx='60'
                cy='50'
                r='12'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                className='text-purple-600'
                opacity='0.4'
              />
              <circle
                cx='60'
                cy='50'
                r='6'
                fill='currentColor'
                className='text-orange-600'
                opacity='0.5'
              />

              {/* Corner Petals */}
              <path
                d='M15 15 Q 20 10 25 15 Q 20 20 15 15'
                fill='currentColor'
                className='text-pink-600'
                opacity='0.3'
              />
              <path
                d='M95 15 Q 100 10 105 15 Q 100 20 95 15'
                fill='currentColor'
                className='text-amber-600'
                opacity='0.3'
              />
              <path
                d='M15 85 Q 20 80 25 85 Q 20 90 15 85'
                fill='currentColor'
                className='text-purple-600'
                opacity='0.3'
              />
              <path
                d='M95 85 Q 100 80 105 85 Q 100 90 95 85'
                fill='currentColor'
                className='text-rose-600'
                opacity='0.3'
              />

              {/* Wave Pattern */}
              <path
                d='M0 50 Q 30 40 60 50 T 120 50'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
                className='text-orange-600'
                opacity='0.3'
              />
              <path
                d='M0 55 Q 30 65 60 55 T 120 55'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
                className='text-rose-600'
                opacity='0.3'
              />

              {/* Decorative Dots */}
              <circle
                cx='15'
                cy='15'
                r='3'
                fill='currentColor'
                className='text-orange-600'
                opacity='0.5'
              />
              <circle
                cx='105'
                cy='15'
                r='3'
                fill='currentColor'
                className='text-pink-600'
                opacity='0.5'
              />
              <circle
                cx='15'
                cy='85'
                r='3'
                fill='currentColor'
                className='text-purple-600'
                opacity='0.5'
              />
              <circle
                cx='105'
                cy='85'
                r='3'
                fill='currentColor'
                className='text-amber-600'
                opacity='0.5'
              />
            </pattern>
          </defs>
          <rect width='100%' height='100%' fill='url(#product-pattern)'>
            <animateTransform
              attributeName='transform'
              type='translate'
              from='0 0'
              to='120 120'
              dur='45s'
              repeatCount='indefinite'
            />
          </rect>
        </svg>
      </div>

      {/* Multiple Floating Gradient Orbs */}
      <div className='absolute top-20 left-10 w-48 h-48 md:w-72 md:h-72 bg-gradient-to-br from-rose-400/25 to-pink-500/25 rounded-full blur-3xl animate-float'></div>
      <div className='absolute top-40 right-20 w-56 h-56 md:w-80 md:h-80 bg-gradient-to-br from-orange-400/30 to-amber-500/30 rounded-full blur-3xl animate-float-delayed'></div>
      <div
        className='absolute bottom-32 left-1/4 w-52 h-52 md:w-72 md:h-72 bg-gradient-to-br from-purple-400/20 to-indigo-500/20 rounded-full blur-3xl animate-float'
        style={{ animationDelay: '1.5s' }}
      ></div>
      <div
        className='absolute bottom-20 right-1/3 w-44 h-44 md:w-64 md:h-64 bg-gradient-to-br from-yellow-400/25 to-orange-500/25 rounded-full blur-3xl animate-float-delayed'
        style={{ animationDelay: '2s' }}
      ></div>
      <div className='absolute top-1/2 left-1/2 w-40 h-40 md:w-60 md:h-60 bg-gradient-to-br from-pink-400/20 to-rose-500/20 rounded-full blur-3xl animate-pulse'></div>
      <div
        className='absolute top-1/3 right-10 w-36 h-36 md:w-52 md:h-52 bg-gradient-to-br from-fuchsia-400/20 to-purple-500/20 rounded-full blur-2xl animate-float'
        style={{ animationDelay: '0.8s' }}
      ></div>

      {/* Geometric Shapes Overlay */}
      <div className='absolute top-10 left-1/4 w-32 h-32 md:w-48 md:h-48 opacity-10'>
        <div
          className='w-full h-full bg-gradient-to-br from-orange-500 to-rose-500 animate-spin-slow'
          style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
        ></div>
      </div>
      <div className='absolute bottom-20 right-1/4 w-28 h-28 md:w-40 md:h-40 opacity-10'>
        <div
          className='w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 animate-spin-slow'
          style={{
            clipPath:
              'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
            animationDirection: 'reverse',
          }}
        ></div>
      </div>

      {/* Decorative Border Elements */}
      <div className='absolute top-0 left-0 w-32 h-32 md:w-48 md:h-48 border-l-4 border-t-4 border-orange-300/40 rounded-tl-3xl'></div>
      <div className='absolute top-0 left-0 w-20 h-20 md:w-28 md:h-28 border-l-2 border-t-2 border-rose-400/50 m-3 md:m-5 rounded-tl-2xl'></div>
      <div className='absolute bottom-0 right-0 w-32 h-32 md:w-48 md:h-48 border-r-4 border-b-4 border-purple-300/40 rounded-br-3xl'></div>
      <div className='absolute bottom-0 right-0 w-20 h-20 md:w-28 md:h-28 border-r-2 border-b-2 border-pink-400/50 m-3 md:m-5 rounded-br-2xl'></div>

      {/* Scattered Sparkle Elements */}
      <div className='absolute top-1/4 left-1/5 w-3 h-3 md:w-4 md:h-4 bg-orange-400 rounded-full animate-pulse opacity-60 shadow-lg shadow-orange-400/50'></div>
      <div
        className='absolute top-1/3 right-1/4 w-2 h-2 md:w-3 md:h-3 bg-rose-400 rounded-full animate-pulse opacity-50'
        style={{ animationDelay: '0.5s' }}
      ></div>
      <div
        className='absolute bottom-1/3 left-1/3 w-3 h-3 bg-purple-400 rounded-full animate-pulse opacity-60'
        style={{ animationDelay: '1s' }}
      ></div>
      <div
        className='absolute bottom-1/4 right-1/5 w-2 h-2 md:w-3 md:h-3 bg-amber-400 rounded-full animate-pulse opacity-50 shadow-lg shadow-amber-400/50'
        style={{ animationDelay: '1.5s' }}
      ></div>
      <div
        className='absolute top-2/3 left-1/6 w-2 h-2 bg-pink-400 rounded-full animate-pulse opacity-50'
        style={{ animationDelay: '0.8s' }}
      ></div>

      <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Section Header */}
        <div className='text-center mb-12 md:mb-16 lg:mb-20'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-100 to-rose-100 border border-orange-200 mb-6'>
            <Sparkles className='w-4 h-4 text-orange-600 animate-pulse' />
            <span className='text-orange-700 font-bold text-xs md:text-sm uppercase tracking-wider'>
              Shop Collection
            </span>
          </div>

          <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4 md:mb-6'>
            <span className='block mb-2'>Handcrafted</span>
            <span className='bg-gradient-to-r from-orange-600 via-rose-600 to-purple-600 bg-clip-text text-transparent'>
              Masterpieces
            </span>
          </h2>

          <p className='text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed'>
            Explore our curated collection of{' '}
            <span className='font-semibold text-orange-600'>
              handcrafted Mithila art
            </span>{' '}
            products, each piece telling its own unique story
          </p>
        </div>

        {/* Products Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10 mb-12 md:mb-16'>
          {products.map((product) => (
            <div
              key={product.id}
              className='group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3'
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image Container */}
              <div className='relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200'>
                <div
                  className='absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110'
                  style={{ backgroundImage: `url(${product.image})` }}
                ></div>

                {/* Gradient Overlay */}
                <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>

                {/* Action Buttons Overlay */}
                <div
                  className={`absolute inset-0 flex items-center justify-center gap-3 transition-all duration-500 ${
                    hoveredProduct === product.id
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  <button className='group/btn w-12 h-12 md:w-14 md:h-14 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-orange-600 hover:scale-110 transition-all shadow-xl'>
                    <Eye
                      size={20}
                      className='text-gray-700 group-hover/btn:text-white transition-colors'
                    />
                  </button>
                  <button
                    onClick={() => toggleLike(product.id)}
                    className={`group/btn w-12 h-12 md:w-14 md:h-14 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-all shadow-xl ${
                      likedProducts.includes(product.id)
                        ? 'bg-rose-600'
                        : 'bg-white/95 hover:bg-rose-600'
                    }`}
                  >
                    <Heart
                      size={20}
                      className={`transition-colors ${
                        likedProducts.includes(product.id)
                          ? 'text-white fill-white'
                          : 'text-gray-700 group-hover/btn:text-white'
                      }`}
                    />
                  </button>
                  <button className='group/btn w-12 h-12 md:w-14 md:h-14 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-purple-600 hover:scale-110 transition-all shadow-xl'>
                    <ShoppingCart
                      size={20}
                      className='text-gray-700 group-hover/btn:text-white transition-colors'
                    />
                  </button>
                </div>

                {/* Category Badge */}
                <div className='absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-lg'>
                  <span className='text-xs font-bold text-orange-600 uppercase tracking-wider'>
                    {product.category}
                  </span>
                </div>

                {/* Special Badge */}
                {product.badge && (
                  <div className='absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2 rounded-full shadow-lg'>
                    <span className='text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1'>
                      <Star className='w-3 h-3 fill-white' />
                      {product.badge}
                    </span>
                  </div>
                )}

                {/* Decorative Corner Accent */}
                <div className='absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-orange-500/20 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
              </div>

              {/* Product Info */}
              <div className='p-5 md:p-6'>
                {/* Rating */}
                <div className='flex items-center gap-2 mb-3'>
                  <div className='flex items-center gap-1'>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className='text-sm font-semibold text-gray-700'>
                    {product.rating}
                  </span>
                </div>

                <h3 className='text-lg md:text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors line-clamp-1'>
                  {product.name}
                </h3>
                <p className='text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed'>
                  {product.description}
                </p>

                {/* Price and Add to Cart */}
                <div className='flex items-center justify-between pt-4 border-t border-gray-100'>
                  <div>
                    <p className='text-xs text-gray-500 mb-1'>Price</p>
                    <span className='text-2xl md:text-3xl font-black bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent'>
                      ₹{product.price.toLocaleString()}
                    </span>
                  </div>
                  <button className='group/add flex items-center gap-2 bg-gradient-to-r from-orange-600 via-rose-600 to-purple-600 text-white px-5 md:px-6 py-3 rounded-full hover:shadow-xl hover:shadow-orange-500/50 transition-all transform hover:scale-105 active:scale-95 font-bold text-sm'>
                    <ShoppingCart
                      size={18}
                      className='group-hover/add:rotate-12 transition-transform'
                    />
                    <span>Add</span>
                  </button>
                </div>
              </div>

              {/* Animated Border on Hover */}
              <div className='absolute inset-0 rounded-3xl border-4 border-transparent group-hover:border-orange-500/20 transition-all duration-500 pointer-events-none'></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className='text-center'>
          {/* View All Button */}
          <button className='group relative overflow-hidden inline-flex items-center gap-3 px-8 md:px-12 py-4 md:py-5 bg-gradient-to-r from-orange-600 via-rose-600 to-purple-600 text-white rounded-full font-bold text-base md:text-lg shadow-2xl hover:shadow-orange-500/50 transition-all transform hover:scale-105 active:scale-95 mb-8'>
            <span className='relative z-10'>View All Products</span>
            <TrendingUp
              size={22}
              className='relative z-10 group-hover:translate-x-1 transition-transform'
            />
            <div className='absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
            <div className='absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700'></div>
          </button>

          {/* Trust Indicators */}
          <div className='flex flex-wrap items-center justify-center gap-6 md:gap-10 text-gray-600 text-xs md:text-sm'>
            <div className='flex items-center gap-2'>
              <CheckCircle className='w-5 h-5 text-green-600' />
              <span>100% Authentic</span>
            </div>
            <div className='hidden sm:block w-px h-4 bg-gray-300'></div>
            <div className='flex items-center gap-2'>
              <CheckCircle className='w-5 h-5 text-blue-600' />
              <span>Free Shipping</span>
            </div>
            <div className='hidden sm:block w-px h-4 bg-gray-300'></div>
            <div className='flex items-center gap-2'>
              <CheckCircle className='w-5 h-5 text-purple-600' />
              <span>Easy Returns</span>
            </div>
            <div className='hidden sm:block w-px h-4 bg-gray-300'></div>
            <div className='flex items-center gap-2'>
              <CheckCircle className='w-5 h-5 text-orange-600' />
              <span>Secure Payment</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-25px) scale(1.05);
          }
        }

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-35px) scale(1.08);
          }
        }

        .animate-float {
          animation: float 7s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 9s ease-in-out infinite;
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

export default FeaturedProducts;

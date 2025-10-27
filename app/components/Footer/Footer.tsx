'use client';

import React from 'react';
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
  Heart,
} from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Shop', href: '#shop' },
    { name: 'About Us', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
  ];

  const categories = [
    { name: 'Sarees', href: '#shop' },
    { name: 'Dupattas', href: '#shop' },
    { name: 'Paintings', href: '#shop' },
    { name: 'Handbags', href: '#shop' },
    { name: 'Suits', href: '#shop' },
    { name: 'Traditional Pag', href: '#shop' },
  ];

  const policies = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms & Conditions', href: '#' },
    { name: 'Shipping Policy', href: '#' },
    { name: 'Return & Refund', href: '#' },
  ];

  return (
    <footer
      id='contact'
      className='bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white'
    >
      {/* Main Footer Content */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12'>
          {/* Brand Section */}
          <div className='lg:col-span-1'>
            <div className='flex items-center space-x-2 mb-6'>
              <div className='w-12 h-12 bg-gradient-to-br from-orange-600 to-red-700 rounded-full flex items-center justify-center'>
                <span className='text-white font-bold text-2xl'>M</span>
              </div>
              <span className='text-2xl font-bold text-white'>
                MithilaArtistry
              </span>
            </div>
            <p className='text-gray-400 mb-6 leading-relaxed'>
              Bringing the timeless beauty of Mithila art to modern fashion and
              home décor. Each piece is handcrafted with love by skilled
              artisans from Bihar.
            </p>
            {/* Social Media Icons */}
            <div className='flex space-x-4'>
              <a
                href='#'
                className='w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors transform hover:scale-110'
              >
                <Facebook size={20} />
              </a>
              <a
                href='#'
                className='w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors transform hover:scale-110'
              >
                <Instagram size={20} />
              </a>
              <a
                href='#'
                className='w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors transform hover:scale-110'
              >
                <Twitter size={20} />
              </a>
              <a
                href='#'
                className='w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors transform hover:scale-110'
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className='text-lg font-bold mb-6 text-white'>Quick Links</h3>
            <ul className='space-y-3'>
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className='text-gray-400 hover:text-orange-500 transition-colors flex items-center group'
                  >
                    <span className='w-0 group-hover:w-2 h-0.5 bg-orange-500 mr-0 group-hover:mr-2 transition-all'></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className='text-lg font-bold mb-6 text-white'>Categories</h3>
            <ul className='space-y-3'>
              {categories.map((category) => (
                <li key={category.name}>
                  <a
                    href={category.href}
                    className='text-gray-400 hover:text-orange-500 transition-colors flex items-center group'
                  >
                    <span className='w-0 group-hover:w-2 h-0.5 bg-orange-500 mr-0 group-hover:mr-2 transition-all'></span>
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className='text-lg font-bold mb-6 text-white'>Contact Us</h3>
            <ul className='space-y-4'>
              <li className='flex items-start space-x-3 text-gray-400'>
                <MapPin
                  className='flex-shrink-0 mt-1 text-orange-500'
                  size={20}
                />
                <span>Mithila Region, Bihar, India 847211</span>
              </li>
              <li className='flex items-center space-x-3 text-gray-400'>
                <Phone className='flex-shrink-0 text-orange-500' size={20} />
                <span>+91 84099 58980</span>
              </li>
              <li className='flex items-center space-x-3 text-gray-400'>
                <Mail className='flex-shrink-0 text-orange-500' size={20} />
                <span>mithilaartistry@gmail.com</span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className='mt-6'>
              <h4 className='text-sm font-semibold mb-3 text-white'>
                Subscribe to our Newsletter
              </h4>
              <div className='flex'>
                <input
                  type='email'
                  placeholder='Your email'
                  className='flex-1 px-4 py-2 bg-gray-700 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-orange-500'
                />
                <button className='px-4 py-2 bg-gradient-to-r from-orange-600 to-red-600 rounded-r-lg hover:from-orange-700 hover:to-red-700 transition-all'>
                  <Mail size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Policies Links */}
        <div className='border-t border-gray-700 mt-12 pt-8'>
          <div className='flex flex-wrap justify-center gap-6 mb-6'>
            {policies.map((policy) => (
              <a
                key={policy.name}
                href={policy.href}
                className='text-sm text-gray-400 hover:text-orange-500 transition-colors'
              >
                {policy.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className='border-t border-gray-700'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
          <div className='flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0'>
            <p className='text-sm text-gray-400 text-center md:text-left'>
              © {currentYear} MithilaArtistry. All rights reserved.
            </p>
            <p className='text-sm text-gray-400 flex items-center'>
              Made with{' '}
              <Heart className='text-red-500 mx-2 fill-current' size={16} /> for
              preserving traditional art
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

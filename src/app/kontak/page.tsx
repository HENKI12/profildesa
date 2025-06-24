'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Menu, X, Mail, MapPin, Phone, Instagram, MessageCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Kontak = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Potensi', href: '/potensi' },
    { label: 'Kontak', href: '/kontak' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-100 via-white to-coral-200 font-['Poppins'] overflow-hidden">
      <style jsx global>{`
        @keyframes pulse-slow {
          0%, 100% {
            box-shadow: 0 0 8px rgba(255, 127, 127, 0.3);
          }
          50% {
            box-shadow: 0 0 12px rgba(255, 127, 127, 0.5);
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
        .active-underline {
          background-color: white;
        }
        .inactive-hover-underline {
          background-color: #ff7f7f;
        }
      `}</style>

      {/* Header */}
      <header className="fixed top-0 z-50 w-full bg-teal-700/90 backdrop-blur-lg shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-coral-300 tracking-wide">
            Desa Sungai Belidak
          </h1>
          <nav className="hidden md:flex space-x-8 text-white font-semibold">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`relative group capitalize transition-colors duration-300 ${
                  pathname === item.href ? 'text-coral-300' : 'hover:text-coral-300'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute left-0 -bottom-0.5 h-1 ${
                    pathname === item.href
                      ? 'active-underline w-full'
                      : 'inactive-hover-underline w-0 group-hover:w-full'
                  } transition-all duration-300`}
                ></span>
              </Link>
            ))}
          </nav>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
              className="md:hidden bg-teal-700/95 backdrop-blur-lg shadow-lg"
            >
              <div className="px-6 py-6 flex flex-col space-y-4 text-white font-semibold">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`relative group capitalize transition-colors duration-300 ${
                      pathname === item.href ? 'text-coral-300' : 'hover:text-coral-300'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`absolute left-0 -bottom-0.5 h-1 ${
                        pathname === item.href
                          ? 'active-underline w-full'
                          : 'inactive-hover-underline w-0 group-hover:w-full'
                      } transition-all duration-300`}
                    ></span>
                  </Link>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Kontak Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4 pt-28 sm:pt-32 pb-16 max-w-3xl text-center"
      >
        <h2 className="text-3xl sm:text-5xl font-black text-teal-900 mb-6">Hubungi Kami</h2>
        <p className="text-base sm:text-lg text-gray-700 mb-10">
          Silakan hubungi kami untuk pertanyaan, saran, atau informasi seputar Desa Sungai Belidak.
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/80 p-6 sm:p-8 rounded-2xl shadow-2xl space-y-6 text-left text-gray-800 backdrop-blur-lg border border-teal-200/50"
        >
          <p className="flex items-center gap-3 text-base sm:text-lg">
            <MapPin className="text-teal-600 w-6 h-6" />
            <span><strong>Alamat:</strong> Jl. Sungai Belidak No. 1, Kec. Damai, Kab. Makmur</span>
          </p>
          <p className="flex items-center gap-3 text-base sm:text-lg">
            <Phone className="text-teal-600 w-6 h-6" />
            <span><strong>Telepon:</strong> 0812-3456-7890</span>
          </p>
          <p className="flex items-center gap-3 text-base sm:text-lg">
            <Mail className="text-teal-600 w-6 h-6" />
            <span><strong>Email:</strong> desasungaibelidak@example.com</span>
          </p>
        </motion.div>

        {/* Tombol Kontak */}
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          {[
            {
              href: 'https://wa.me/6281234567890',
              label: 'WhatsApp',
              icon: <MessageCircle size={22} />,
              color: 'from-teal-500 to-coral-500',
            },
            {
              href: 'mailto:desasungaibelidak@example.com',
              label: 'Email',
              icon: <Mail size={22} />,
              color: 'from-blue-500 to-teal-500',
            },
            {
              href: 'https://goo.gl/maps/example',
              label: 'Google Maps',
              icon: <MapPin size={22} />,
              color: 'from-red-500 to-coral-500',
            },
            {
              href: 'https://instagram.com/desasungaibelidak',
              label: 'Instagram',
              icon: <Instagram size={22} />,
              color: 'from-pink-500 to-coral-500',
            },
          ].map((item, idx) => (
            <motion.a
              key={idx}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 bg-gradient-to-r ${item.color} text-white px-5 py-3 rounded-full shadow-xl text-sm sm:text-base font-bold tracking-wide`}
            >
              {item.icon}
              {item.label}
            </motion.a>
          ))}
        </div>
      </motion.section>

      {/* Google Maps Embed */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="container mx-auto px-4 max-w-5xl mt-12"
      >
        <h3 className="text-2xl sm:text-3xl font-extrabold text-teal-900 text-center mb-4">
          Lokasi Desa Kami
        </h3>
        <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-teal-200 aspect-[4/3] w-full">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31918.52400488548!2d109.1813903385371!3d-0.06811849559738584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e1d5e08f7177853%3A0xf3e63de5f41147e!2sSungai%20Belidak!5e0!3m2!1sid!2sid!4v1750744063618!5m2!1sid!2sid"
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Peta Desa Sungai Belidak"
          ></iframe>
        </div>
      </motion.div>
      

      {/* Wave Divider */}
      <div className="w-full h-24 bg-teal-800/10 mt-16">
        <svg className="w-full h-full" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path
            d="M0,0 C280,80 720,120 1080,80 1440,40 1440,100 1440,100 L0,100 Z"
            fill="#f5f5f5"
          ></path>
        </svg>
      </div>

      

      {/* Footer */}
      <footer className="bg-teal-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-xl sm:text-2xl font-bold text-coral-400 mb-4">Desa Sungai Belidak</h1>
          <div className="flex flex-wrap justify-center gap-6 mb-6 text-sm sm:text-base font-medium">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`transition-colors duration-300 ${
                  pathname === item.href ? 'text-coral-300 font-bold' : 'hover:text-coral-300'
                } capitalize`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex justify-center gap-6 mb-6">
            <a href="https://instagram.com/desasungaibelidak" className="text-teal-300 hover:text-coral-400">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="https://wa.me/6281234567890" className="text-teal-300 hover:text-coral-400">
              <MessageCircle className="w-6 h-6" />
            </a>
            <a href="mailto:info@desasungaibelidak.com" className="text-teal-300 hover:text-coral-400">
              <Mail className="w-6 h-6" />
            </a>
            <a href="https://maps.google.com/?q=Desa+Sungai+Belidak" className="text-teal-300 hover:text-coral-400">
              <MapPin className="w-6 h-6" />
            </a>
          </div>
          <p className="text-xs sm:text-sm text-teal-400/70">
            © 2025 <strong className="text-white">Desa Sungai Belidak</strong>. Dibuat oleh KKU Kelompok 80 Universitas Muhammadiyah Pontianak.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Kontak;

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X,  Instagram, MessageCircle,  MapPin,  Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Potensi = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Potensi', href: '/potensi' },
    { label: 'Kontak', href: '/kontak' },
  ];

  const potensiList = [
    {
      title: 'Pertanian',
      desc: 'Desa Sungai Belidak memiliki lahan subur yang cocok untuk padi, jagung, dan hortikultura.',
      img: '/farm.jpg',
      anim: { initial: { opacity: 0, x: 50 }, animate: { opacity: 1, x: 0 } },
    },
    {
      title: 'Pariwisata Alam',
      desc: 'Air terjun, bukit hijau, dan agrowisata menjadikan desa ini tujuan wisata menarik.',
      img: '/destination.jpg',
      anim: { initial: { opacity: 0, x: -50 }, animate: { opacity: 1, x: 0 } },
    },
    {
      title: 'Kerajinan Tangan',
      desc: 'Produk anyaman bambu, tenun, dan hasil seni warga desa banyak diminati pasar luar.',
      img: '/craft.jpg',
      anim: { initial: { opacity: 0, x: 50 }, animate: { opacity: 1, x: 0 } },
    },
    {
      title: 'Peternakan',
      desc: 'Warga membudidayakan sapi, kambing, dan unggas sebagai pendukung ekonomi desa.',
      img: '/peternakan.jpg',
      anim: { initial: { opacity: 0, x: -50 }, animate: { opacity: 1, x: 0 } },
    },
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
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-coral-300 tracking-wide">
            Desa Sungai Belidak
          </h1>
          <nav className="hidden md:flex space-x-10 text-white font-semibold">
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
            className="md:hidden text-white hover:text-coral-300 transition-colors duration-300"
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
              <div className="container mx-auto px-6 py-6 flex flex-col space-y-4 text-white font-semibold">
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

      {/* Title Section */}
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-4xl md:text-6xl font-black text-teal-900 mb-12 text-center pt-24 md:pt-32"
      >
        Potensi Desa Sungai Belidak
      </motion.h1>

      {/* Potensi Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto px-6 pb-16">
        {potensiList.map((item, idx) => (
          <motion.div
            key={idx}
            initial={item.anim.initial}
            animate={item.anim.animate}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            className="bg-white/80 rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 backdrop-blur-lg border border-teal-200/50 group"
          >
            <Image
              src={item.img}
              alt={item.title}
              width={600}
              height={400}
              className="rounded-lg mb-4 object-cover w-full h-[250px] group-hover:scale-105 transition-transform duration-500"
            />
            <h2 className="text-2xl font-semibold text-teal-700 mb-2">{item.title}</h2>
            <p className="text-gray-700">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Wave Divider */}
      <div className="w-full h-24 bg-teal-800/10">
        <svg className="w-full h-full" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path
            d="M0,0 C280,80 720,120 1080,80 1440,40 1440,100 1440,100 L0,100 Z"
            fill="#f5f5f5"
          ></path>
        </svg>
      </div>

      {/* Footer */}
      <footer className="bg-teal-900 text-white py-12">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center space-y-8"
          >
            <h1 className="text-2xl md:text-3xl font-bold text-coral-400 tracking-tight">
              Desa Sungai Belidak
            </h1>
            <div className="flex flex-wrap justify-center gap-8 text-base font-medium">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative transition-colors duration-300 ${
                    pathname === item.href
                      ? 'text-coral-300 font-bold scale-105'
                      : 'hover:text-coral-300 hover:scale-100'
                  } capitalize`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 -bottom-1 h-0.5 w-0 ${
                      pathname === item.href ? 'bg-coral-300 w-full' : 'hover:bg-coral-300 hover:w-full'
                    } transition-all duration-300`}
                  ></span>
                </Link>
              ))}
            </div>
            <div className="flex space-x-6">
              <motion.a
                href="https://instagram.com/desasungaibelidak"
                className="text-teal-300 hover:text-coral-400 transition-all duration-300"
                aria-label="Instagram"
                whileHover={{ scale: 1.3, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Instagram className="w-7 h-7" />
              </motion.a>
              <motion.a
                href="https://wa.me/6281234567890"
                className="text-teal-300 hover:text-coral-400 transition-all duration-300"
                aria-label="WhatsApp"
                whileHover={{ scale: 1.3, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <MessageCircle className="w-7 h-7" />
              </motion.a>
              <motion.a
                              href="mailto:info@desasungaibelidak.com"
                              className="text-teal-300 hover:text-coral-400 transition-all duration-300"
                              aria-label="Email"
                              whileHover={{ scale: 1.3, rotate: 5 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Mail className="w-7 h-7" />
                            </motion.a>
                            <motion.a
                              href="https://maps.google.com/?q=Desa+Sungai+Belidak"
                              className="text-teal-300 hover:text-coral-400 transition-all duration-300"
                              aria-label="Google Maps"
                              whileHover={{ scale: 1.3, rotate: 5 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <MapPin className="w-7 h-7" />
                            </motion.a>
            </div>
            <p className="text-sm text-teal-400/70 text-center max-w-2xl">
              © 2025 <span className="font-semibold text-white">Desa Sungai Belidak</span>. Dibuat Oleh KKU Kelompok 80 Universitas Muhammadiyah Pontianak.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default Potensi;

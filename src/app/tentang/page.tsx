'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Instagram, MessageCircle, MapPin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

const Tentang = () => {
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
      <style jsx>{`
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
        .army-green {
          color: #4B5320;
        }
        .army-green-hover:hover {
          color: #6B7280;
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
        <div className="container mx-auto pl-0 pr-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Image
              src="/logoo.png"
              alt="Logo Desa Sungai Belidak"
              width={60}
              height={60}
              className="object-contain"
              priority
            />
            <div className="flex flex-col">
              <h1 className="text-2xl md:text-3xl font-extrabold text-coral-300 tracking-wide">
                Desa Sungai Belidak
              </h1>
              <p className="text-sm text-white/80">
                Kec. Sungai Kakap, Kabupaten Kubu Raya, Kalimantan Barat
              </p>
            </div>
          </div>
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
              <div className="container mx-auto pl-0 pr-6 py-6 flex flex-col space-y-4 text-white font-semibold">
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

      {/* About Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-teal-200/50 mt-24 sm:mt-28 md:mt-36"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-teal-900 mb-6 text-center">
          Tentang Desa Sungai Belidak
        </h2>
        <div className="flex flex-col md:flex-row items-center md:gap-10 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full md:w-1/2"
          >
            <Image
              src="/pemandangan.jpg"
              alt="Gambar Desa Sungai Belidak"
              width={600}
              height={400}
              className="rounded-xl shadow-md object-cover w-full h-auto group-hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full md:w-1/2 text-base sm:text-lg text-gray-700 leading-relaxed text-justify"
          >
            <p className="mb-4">
              <strong>Desa Sungai Belidak</strong> adalah permata tersembunyi di tengah pedesaan hijau nan subur.
            </p>
            <p className="mb-4">
              Dikenal karena <strong>gotong royong</strong> dan budaya lokal yang lestari, masyarakatnya aktif
              dalam pertanian dan ekonomi kreatif.
            </p>
            <p>
              Sungai Belidak bukan hanya nama, tapi semangat menyatukan manusia, budaya, dan alam.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Gallery Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-5xl mx-auto mt-12 sm:mt-16"
      >
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-teal-900 text-center mb-6">
          Galeri Desa
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-items-center">
          {['desa1.jpg', 'desa2.jpg', 'desa3.jpg'].map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="mx-auto"
            >
              <Image
                src={`/${src}`}
                alt={`Galeri Desa Sungai Belidak ${idx + 1}`}
                width={400}
                height={300}
                className="rounded-lg shadow-md hover:scale-105 transition-transform duration-300 object-cover w-full max-w-[90%]"
              />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Video Profile Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="max-w-4xl mx-auto mt-12 sm:mt-16"
      >
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-teal-900 text-center mb-6">
          Video Profil Desa
        </h3>
        <div className="relative w-full pb-[56.25%] rounded-xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.youtube.com/embed/u_N9g1cbyjQ"
            title="Profil Desa Sungai Belidak"
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full"
          ></iframe>
        </div>
      </motion.section>

      {/* Map Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="container mx-auto mt-16 max-w-5xl px-6"
      >
        <h3 className="text-2xl md:text-3xl font-extrabold text-teal-900 text-center mb-4">
          Lokasi Desa Kami
        </h3>
        <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-teal-200">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31918.52400488548!2d109.1813903385371!3d-0.06811849559738584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e1d5e08f7177853%3A0xf3e63de5f41147e!2sSungai%20Belidak%2C%20Kec.%20Sungai%20Kakap%2C%20Kabupaten%20Kubu%20Raya%2C%20Kalimantan%20Barat!5e0!3m2!1sid!2sid!4v1750744063618!5m2!1sid!2sid"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Peta Desa Sungai Belidak"
          ></iframe>
        </div>
      </motion.div>

      {/* Testimonial Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="max-w-5xl mx-auto mt-12 sm:mt-16 mb-12 sm:mb-16"
      >
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-teal-900 text-center mb-8">
          Testimoni Warga
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { nama: 'Pak Rudi', pesan: 'Saya bangga tinggal di Desa Sungai Belidak. Lingkungannya damai dan asri!' },
            { nama: 'Bu Sari', pesan: 'Gotong royong warga sangat kuat. Semua terasa seperti keluarga besar.' },
            { nama: 'Dimas', pesan: 'Tempat terbaik untuk tumbuh dan belajar mencintai alam.' },
          ].map((testi, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-white/80 p-4 sm:p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 backdrop-blur-lg border border-teal-200/50"
            >
              <p className="italic text-gray-700 mb-4">“{testi.pesan}”</p>
              <p className="text-teal-800 font-semibold text-right">- {testi.nama}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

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
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center space-y-8"
          >
            <div className="text-center">
              <h1 className="text-2xl md:text-3xl font-bold text-coral-400 tracking-tight">
                Desa Sungai Belidak
              </h1>
              <p className="text-sm text-teal-400/80 mt-1">
                Kec. Sungai Kakap, Kabupaten Kubu Raya, Kalimantan Barat
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-base md:text-lg font-medium">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative capitalize transition-colors duration-300 ${
                    pathname === item.href
                      ? 'text-coral-300 font-bold'
                      : 'text-teal-200 hover:text-coral-300'
                  }`}
                  aria-label={`Navigate to ${item.label} page`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 ${
                      pathname === item.href
                        ? 'bg-coral-300 w-full'
                        : 'bg-coral-300 w-0 group-hover:w-full'
                    } transition-all duration-300`}
                  ></span>
                </Link>
              ))}
            </div>
            <div className="flex flex-col items-center gap-4">
              <h3 className="text-lg md:text-xl font-semibold text-coral-300">
                Hubungi Kami
              </h3>
              <div className="flex justify-center gap-6 md:gap-8">
                <motion.a
                  href="https://instagram.com/desasungaibelidak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-300 hover:text-coral-400 transition-all duration-300"
                  aria-label="Follow Desa Sungai Belidak on Instagram"
                  whileHover={{ scale: 1.3, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Instagram className="w-7 h-7" />
                </motion.a>
                <motion.a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-300 hover:text-coral-400 transition-all duration-300"
                  aria-label="Contact Desa Sungai Belidak via WhatsApp"
                  whileHover={{ scale: 1.3, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MessageCircle className="w-7 h-7" />
                </motion.a>
                <motion.a
                  href="mailto:desasungaibelidak@example.com"
                  className="text-teal-300 hover:text-coral-400 transition-all duration-300"
                  aria-label="Send email to Desa Sungai Belidak"
                  whileHover={{ scale: 1.3, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Mail className="w-7 h-7" />
                </motion.a>
                <motion.a
                  href="https://maps.google.com/?q=Desa+Sungai+Belidak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-300 hover:text-coral-400 transition-all duration-300"
                  aria-label="View Desa Sungai Belidak on Google Maps"
                  whileHover={{ scale: 1.3, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MapPin className="w-7 h-7" />
                </motion.a>
              </div>
            </div>
            <p className="text-sm text-teal-400/80 text-center max-w-2xl">
              © 2025 <span className="font-semibold text-white">Desa Sungai Belidak</span>. Dibuat oleh KKU Kelompok 80 Universitas Muhammadiyah Pontianak.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default Tentang;
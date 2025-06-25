'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, Instagram, MessageCircle, Leaf, MapPin, Users, Mail } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const Beranda = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Potensi', href: '/potensi' },
    { label: 'Kontak', href: '/kontak' },
  ];

  const quickFacts = [
    { icon: Users, label: 'Penduduk', value: '2,500 Jiwa' },
    { icon: MapPin, label: 'Lokasi', value: 'Kec. Damai' },
    { icon: Leaf, label: 'Pertanian', value: '80% Lahan' },
  ];

  const featuredPotensi = [
    { title: 'Pertanian', desc: 'Lahan subur untuk padi dan hortikultura.', img: '/farm.jpg' },
    { title: 'Pariwisata', desc: 'Air terjun dan bukit hijau yang memikat.', img: '/destination.jpg' },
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

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative h-[80vh] w-full"
      >
        <Image
          src="/pemandangan.jpg"
          alt="Pemandangan Desa Sungai Belidak"
          layout="fill"
          objectFit="cover"
          className="brightness-75"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-extrabold !text-white mb-4 drop-shadow-lg leading-snug"
          >
            Selamat Datang di Desa Sungai Belidak
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl !text-white/90 max-w-2xl drop-shadow-md leading-relaxed"
          >
            Nikmati pesona alam, semangat gotong royong, dan inovasi menuju masa depan lestari.
          </motion.p>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6"
          >
            <Link
              href="/tentang"
              className="inline-flex items-center bg-gradient-to-r from-coral-500 to-teal-500 text-white px-8 py-4 rounded-full shadow-2xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,127,127,0.5)] text-shadow-sm"
            >
              Jelajahi Sekarang <ArrowRight className="ml-3 w-6 h-6" />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Quick Facts Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto px-6 py-20"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-teal-800 text-center mb-8 leading-snug">
          Sekilas Desa
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {quickFacts.map((fact, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-white/70 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 backdrop-blur-lg border border-teal-100/50 text-center"
            >
              <fact.icon className="w-12 h-12 text-coral-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-teal-600">{fact.label}</h3>
              <p className="text-gray-600">{fact.value}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Featured Potensi Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-5xl mx-auto px-6 py-20 bg-teal-700/5"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-teal-800 text-center mb-8 leading-snug">
          Potensi Unggulan
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredPotensi.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-white/70 rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 backdrop-blur-lg border border-teal-100/50 group"
            >
              <div className="relative">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={600}
                  height={400}
                  className="rounded-lg mb-4 object-cover w-full h-[200px] group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-semibold text-teal-600 mb-2">{item.title}</h3>
              <p className="text-gray-600 mb-4">{item.desc}</p>
              <Link
                href="/potensi"
                className="army-green army-green-hover font-medium flex items-center transition-colors duration-300"
              >
                Selengkapnya <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

{/* CTA Banner */}
<motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8, ease: 'easeOut' }}
  className="relative max-w-5xl mx-auto px-6 sm:px-10 py-16 sm:py-20 mt-16 mb-12 rounded-3xl bg-white shadow-[0_12px_50px_rgba(0,0,0,0.05)] border border-gray-100 text-center overflow-hidden"
>
  {/* Dekorasi Gradasi Latar */}
  <div className="absolute -top-10 -left-10 w-60 h-60 bg-gradient-to-br from-teal-200 via-coral-300 to-transparent rounded-full blur-[100px] opacity-20 pointer-events-none z-0" />
  <div className="absolute -bottom-12 right-0 w-60 h-60 bg-gradient-to-tl from-orange-200 via-teal-300 to-transparent rounded-full blur-[100px] opacity-20 pointer-events-none z-0" />

  {/* Konten CTA */}
  <div className="relative z-10">
    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-teal-800 mb-4 leading-tight">
      Jadilah Bagian dari Perubahan 
    </h2>
    <p className="text-gray-700 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
      Dukung kegiatan komunitas dan pembangunan Desa Sungai Belidak. Mari wujudkan desa digital bersama!
    </p>

    {/* Tombol Solid dengan Animasi */}
    <motion.div
      whileHover={{ scale: 1.08, rotate: 1 }}
      whileTap={{ scale: 0.95 }}
      className="inline-block"
    >
      <Link
        href="/kontak"
        className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white text-base sm:text-lg font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-md transition-all duration-300"
      >
        Hubungi Kami
        <ArrowRight className="w-5 h-5" />
      </Link>
    </motion.div>
  </div>
</motion.section>


      {/* Wave Divider */}
      <div className="w-full h-24 bg-teal-700/5">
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

export default Beranda;
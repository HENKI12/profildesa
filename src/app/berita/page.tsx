'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Calendar, Megaphone, Newspaper } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

const BeritaPengumuman = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Profil Desa', href: '/tentang' },
    { label: 'Potensi', href: '/potensi' },
    { label: 'Layanan Publik', href: '/layanan-publik' },
    { label: 'Berita & Pengumuman', href: '/berita' },
    { label: 'Kontak', href: '/kontak' },
  ];

  // Sample data with image paths for each section
  const beritaItems = [
    {
      title: 'Kerja Bakti Bersama',
      description: 'Warga desa melaksanakan kerja bakti membersihkan lingkungan pada Minggu, 10 Agustus 2025.',
      image: '/berita1.jpg',
    },
    {
      title: 'Rapat Rutin Bulanan',
      description: 'Pemerintah desa mengadakan rapat evaluasi pembangunan pada Rabu, 14 Agustus 2025.',
      image: '/berita2.jpg',
    },
  ];

  const pengumumanItems = [
    {
      title: 'Pembagian BLT Dana Desa',
      description: 'Dilaksanakan pada 20 Agustus 2025 di Balai Desa.',
      image: '/pemandangan.jpg',
    },
    {
      title: 'Pengumuman Pemilihan Ketua RT',
      description: 'Pendaftaran calon Ketua RT dibuka hingga 25 Agustus 2025.',
      image: '/pengumuman2.jpg',
    },
  ];

  const agendaItems = [
    {
      title: '17 Agustus 2025 - Perayaan HUT RI',
      description: 'Lomba rakyat & malam hiburan di lapangan desa.',
      image: '/agenda1.jpg',
    },
    {
      title: '1 September 2025 - Musyawarah Desa',
      description: 'Pembahasan rencana pembangunan tahun depan.',
      image: '/agenda2.jpg',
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

      {/* Header with Logo and Village Name */}
      <header className="fixed top-0 z-50 w-full bg-teal-700/90 backdrop-blur-lg shadow-lg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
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
          <nav className="hidden md:flex items-center space-x-8 text-white font-semibold">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`relative group capitalize transition-colors duration-300 whitespace-nowrap ${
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
              <div className="container mx-auto px-4 sm:px-6 py-6 flex flex-col space-y-4 text-white font-semibold">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`relative group capitalize transition-colors duration-300 py-2 ${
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

      {/* Main Content */}
      <main className="pt-28 sm:pt-32 md:pt-36 container mx-auto px-4 space-y-16">
        {/* Berita Kegiatan */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/80 p-6 rounded-2xl shadow-xl backdrop-blur-lg border border-teal-200"
        >
          <h2 className="text-3xl font-bold text-teal-900 flex items-center gap-2 mb-6">
            <Newspaper className="w-8 h-8 text-coral-400" /> Berita Kegiatan Desa
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {beritaItems.map((item, index) => (
              <div key={index} className="p-4 bg-teal-50 rounded-lg shadow flex items-start gap-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={120}
                  height={120}
                  className="rounded-md object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold text-teal-800">{item.title}</h3>
                  <p className="text-gray-700 text-sm mt-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Pengumuman Resmi */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/80 p-6 rounded-2xl shadow-xl backdrop-blur-lg border border-teal-200"
        >
          <h2 className="text-3xl font-bold text-teal-900 flex items-center gap-2 mb-6">
            <Megaphone className="w-8 h-8 text-coral-400" /> Pengumuman Resmi
          </h2>
          <ul className="space-y-4">
            {pengumumanItems.map((item, index) => (
              <li key={index} className="p-4 bg-teal-50 rounded-lg shadow flex items-start gap-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={100}
                  height={100}
                  className="rounded-md object-cover"
                />
                <div>
                  <p className="font-semibold text-teal-800">{item.title}</p>
                  <p className="text-sm text-gray-700">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.section>

        {/* Agenda Desa */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white/80 p-6 rounded-2xl shadow-xl backdrop-blur-lg border border-teal-200 mb-12"
        >
          <h2 className="text-3xl font-bold text-teal-900 flex items-center gap-2 mb-6">
            <Calendar className="w-8 h-8 text-coral-400" /> Agenda Acara Desa
          </h2>
          <div className="space-y-4">
            {agendaItems.map((item, index) => (
              <div key={index} className="p-4 bg-teal-50 rounded-lg shadow flex items-start gap-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={120}
                  height={120}
                  className="rounded-md object-cover"
                />
                <div>
                  <p className="font-semibold text-teal-800">{item.title}</p>
                  <p className="text-sm text-gray-700">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default BeritaPengumuman;
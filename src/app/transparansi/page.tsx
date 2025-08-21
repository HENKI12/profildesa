'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, FileText, BarChart3, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Transparansi = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Potensi', href: '/potensi' },
    { label: 'Layanan Publik', href: '/layanan-publik' },
    { label: 'Berita & Pengumuman', href: '/berita' },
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


      {/* Transparansi Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="container mx-auto px-6 pt-24 pb-16 md:pt-32 md:pb-24 max-w-5xl text-center"
      >
        <h2 className="text-4xl md:text-6xl font-black text-teal-900 mb-6">
          Transparansi Keuangan Desa
        </h2>
        <p className="text-lg md:text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
          Transparansi adalah komitmen kami untuk membangun kepercayaan warga
          melalui keterbukaan informasi terkait anggaran dan program desa.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {/* APBDes */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/80 p-6 rounded-2xl shadow-2xl border border-teal-200/50 text-left"
          >
            <FileText className="w-12 h-12 text-teal-600 mb-4" />
            <h3 className="text-2xl font-bold text-teal-900 mb-2">APBDes</h3>
            <p className="text-gray-700 mb-4">
              Dokumen Anggaran Pendapatan dan Belanja Desa sebagai dasar
              perencanaan pembangunan.
            </p>
            <Link
              href="/dokumen/apbdes.pdf"
              target="_blank"
              className="text-coral-500 font-semibold hover:underline"
            >
              Lihat Dokumen
            </Link>
          </motion.div>

          {/* Laporan Realisasi */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/80 p-6 rounded-2xl shadow-2xl border border-teal-200/50 text-left"
          >
            <BarChart3 className="w-12 h-12 text-teal-600 mb-4" />
            <h3 className="text-2xl font-bold text-teal-900 mb-2">
              Laporan Realisasi
            </h3>
            <p className="text-gray-700 mb-4">
              Informasi realisasi anggaran secara periodik untuk menjamin
              akuntabilitas penggunaan dana desa.
            </p>
            <Link
              href="/dokumen/realisasi.pdf"
              target="_blank"
              className="text-coral-500 font-semibold hover:underline"
            >
              Lihat Laporan
            </Link>
          </motion.div>

          {/* Program Kerja Tahunan */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/80 p-6 rounded-2xl shadow-2xl border border-teal-200/50 text-left"
          >
            <Calendar className="w-12 h-12 text-teal-600 mb-4" />
            <h3 className="text-2xl font-bold text-teal-900 mb-2">
              Program Tahunan
            </h3>
            <p className="text-gray-700 mb-4">
              Rencana kegiatan dan pembangunan yang akan dilaksanakan dalam satu
              tahun anggaran.
            </p>
            <Link
              href="/dokumen/program.pdf"
              target="_blank"
              className="text-coral-500 font-semibold hover:underline"
            >
              Lihat Program
            </Link>
          </motion.div>
        </div>
      </motion.section>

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
            <p className="text-sm text-teal-400/80 text-center max-w-2xl">
              © 2025{' '}
              <span className="font-semibold text-white">
                Desa Sungai Belidak
              </span>
              . Dibuat oleh KKU Kelompok 80 Universitas Muhammadiyah Pontianak.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default Transparansi;

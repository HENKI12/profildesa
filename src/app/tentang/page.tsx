'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Tentang = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  const navItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Potensi', href: '/potensi' },
    { label: 'Kontak', href: '/kontak' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 via-white to-green-200 p-6 font-sans">
      {/* Header */}
      <header className="flex justify-between items-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-green-800">Desa Harmoni</h1>

        {/* Desktop Nav */}
        <nav className="space-x-4 text-green-700 font-medium hidden md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative group capitalize"
            >
              <span className="group-hover:text-green-600 transition-colors duration-300">
                {item.label}
              </span>
              <span className="absolute left-0 -bottom-0.5 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}
        </nav>

        {/* Menu Button Mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-green-700"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {/* Mobile Nav */}
      {menuOpen && (
        <nav className="flex flex-col mb-8 space-y-2 text-green-700 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative group capitalize"
              onClick={() => setMenuOpen(false)}
            >
              <span className="group-hover:text-green-600 transition-colors duration-300">
                {item.label}
              </span>
              <span className="absolute left-0 -bottom-0.5 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}
        </nav>
      )}

      {/* Konten Tentang */}
      <section className="max-w-5xl mx-auto bg-white/90 rounded-2xl shadow-xl p-8 backdrop-blur-md">
        <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-6 text-center" data-aos="fade-up">
          Tentang Desa Harmoni
        </h2>
        <div className="flex flex-col md:flex-row items-center md:gap-10 gap-6">
          <div className="w-full md:w-1/2" data-aos="fade-right">
            <Image
              src="/desa.jpg"
              alt="Gambar Desa Harmoni"
              width={600}
              height={400}
              className="rounded-xl shadow-md object-cover"
            />
          </div>
          <div
            className="w-full md:w-1/2 text-lg text-gray-700 leading-relaxed text-justify"
            data-aos="fade-left"
          >
            <p className="mb-4">
              <strong>Desa Harmoni</strong> adalah permata tersembunyi di tengah pedesaan hijau nan subur.
            </p>
            <p className="mb-4">
              Dikenal karena <strong>gotong royong</strong> dan budaya lokal yang lestari, masyarakatnya aktif
              dalam pertanian dan ekonomi kreatif.
            </p>
            <p>
              Harmoni bukan hanya nama, tapi semangat menyatukan manusia, budaya, dan alam.
            </p>
          </div>
        </div>
      </section>

      {/* Galeri */}
      <section className="max-w-5xl mx-auto mt-16" data-aos="fade-up">
        <h3 className="text-3xl font-bold text-green-900 text-center mb-6">Galeri Desa</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {['galeri1.jpg', 'galeri2.jpg', 'galeri3.jpg'].map((src, idx) => (
            <Image
              key={idx}
              src={`/${src}`}
              alt={`Galeri ${idx + 1}`}
              width={400}
              height={300}
              className="rounded-lg shadow-md hover:scale-105 transition-transform duration-300 object-cover"
            />
          ))}
        </div>
      </section>

      {/* Video Profil */}
      <section className="max-w-4xl mx-auto mt-16" data-aos="zoom-in-up">
        <h3 className="text-3xl font-bold text-green-900 text-center mb-6">Video Profil Desa</h3>
        <div className="relative w-full pb-[56.25%] rounded-xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.youtube.com/embed/emddwjzuNW4"
            title="Profil Desa Harmoni"
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full"
          ></iframe>
        </div>
      </section>

      {/* Testimoni */}
      <section className="max-w-5xl mx-auto mt-16 mb-16" data-aos="fade-up">
        <h3 className="text-3xl font-bold text-green-900 text-center mb-8">Testimoni Warga</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { nama: 'Pak Rudi', pesan: 'Saya bangga tinggal di Desa Harmoni. Lingkungannya damai dan asri!' },
            { nama: 'Bu Sari', pesan: 'Gotong royong warga sangat kuat. Semua terasa seperti keluarga besar.' },
            { nama: 'Dimas', pesan: 'Tempat terbaik untuk tumbuh dan belajar mencintai alam.' },
          ].map((testi, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300"
              data-aos="fade-up"
              data-aos-delay={idx * 200}
            >
              <p className="italic text-gray-700 mb-4">“{testi.pesan}”</p>
              <p className="text-green-800 font-semibold text-right">- {testi.nama}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 mt-10">
        © 2025 <strong>Desa Harmoni</strong>. Dibuat dengan ❤️ oleh Pemuda Desa.
      </footer>
    </div>
  );
};

export default Tentang;

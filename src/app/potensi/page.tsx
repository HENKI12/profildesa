'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Potensi = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
    });
  }, []);

  const potensiList = [
    {
      title: 'Pertanian',
      desc: 'Desa Harmoni memiliki lahan subur yang cocok untuk padi, jagung, dan hortikultura.',
      img: '/pertanian.jpg',
      anim: 'fade-right',
    },
    {
      title: 'Pariwisata Alam',
      desc: 'Air terjun, bukit hijau, dan agrowisata menjadikan desa ini tujuan wisata menarik.',
      img: '/pariwisata.jpg',
      anim: 'fade-left',
    },
    {
      title: 'Kerajinan Tangan',
      desc: 'Produk anyaman bambu, tenun, dan hasil seni warga desa banyak diminati pasar luar.',
      img: '/kerajinan.jpg',
      anim: 'fade-right',
    },
    {
      title: 'Peternakan',
      desc: 'Warga membudidayakan sapi, kambing, dan unggas sebagai pendukung ekonomi desa.',
      img: '/peternakan.jpg',
      anim: 'fade-left',
    },
  ];

  const menuItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Potensi', href: '/potensi' },
    { label: 'Kontak', href: '/kontak' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 via-white to-green-200 p-6 font-sans">
      {/* Header dan Navigasi */}
      <header className="flex justify-between items-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-green-800">Desa Harmoni</h1>

        {/* Desktop Navigation */}
        <nav className="space-x-4 text-green-700 font-medium hidden md:flex">
          {menuItems.map((item) => (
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

        {/* Tombol Menu Mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-green-700"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {/* Navigasi Mobile */}
      {menuOpen && (
        <nav className="flex flex-col mb-8 space-y-2 text-green-700 md:hidden">
          {menuItems.map((item) => (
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

      {/* Judul Halaman */}
      <h1 className="text-4xl font-bold text-green-800 mb-10 text-center" data-aos="zoom-in">
        Potensi Desa Harmoni
      </h1>

      {/* Konten Potensi */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {potensiList.map((item, idx) => (
          <div
            key={idx}
            className="bg-white/80 rounded-xl shadow-lg p-6 hover:shadow-xl transition"
            data-aos={item.anim}
          >
            <Image
              src={item.img}
              alt={item.title}
              width={600}
              height={400}
              className="rounded-lg mb-4 object-cover"
            />
            <h2 className="text-2xl font-semibold text-green-700 mb-2">{item.title}</h2>
            <p className="text-gray-700">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 mt-16">
        © 2025 <strong>Desa Harmoni</strong>. Dibuat dengan ❤️ oleh Pemuda Desa.
      </footer>
    </div>
  );
};

export default Potensi;

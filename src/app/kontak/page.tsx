'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Menu,
  X,
  Mail,
  MapPin,
  Phone,
  Instagram,
  MessageCircleMore,
} from 'lucide-react';

const Kontak = () => {
  const [menuOpen, setMenuOpen] = useState(false);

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

      {/* Konten Halaman Kontak */}
      <section className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">Hubungi Kami</h2>
        <p className="text-lg text-gray-700 mb-8">
          Silakan hubungi kami untuk pertanyaan, saran, atau informasi seputar Desa Harmoni.
        </p>

        <div className="bg-white/80 p-6 rounded-xl shadow-lg space-y-4 text-left text-gray-800 backdrop-blur">
          <p className="flex items-center gap-3">
            <MapPin className="text-green-600" />
            <span><strong>Alamat:</strong> Jl. Desa Harmoni No. 1, Kec. Damai, Kab. Makmur</span>
          </p>
          <p className="flex items-center gap-3">
            <Phone className="text-green-600" />
            <span><strong>Telepon:</strong> 0812-3456-7890</span>
          </p>
          <p className="flex items-center gap-3">
            <Mail className="text-green-600" />
            <span><strong>Email:</strong> desaharmoni@example.com</span>
          </p>
        </div>

        {/* Tombol Kontak */}
        <div className="flex justify-center flex-wrap gap-4 mt-10">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-full shadow-md transition hover:scale-105"
          >
            <MessageCircleMore size={18} /> WhatsApp
          </a>
          <a
            href="mailto:desaharmoni@example.com"
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-full shadow-md transition hover:scale-105"
          >
            <Mail size={18} /> Email
          </a>
          <a
            href="https://goo.gl/maps/example"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full shadow-md transition hover:scale-105"
          >
            <MapPin size={18} /> Google Maps
          </a>
          <a
            href="https://instagram.com/desaharmoni"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-full shadow-md transition hover:scale-105"
          >
            <Instagram size={18} /> Instagram
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-center text-sm text-gray-500">
        © 2025 <strong>Desa Harmoni</strong>. Dibuat dengan ❤️ oleh Pemuda Desa.
      </footer>
    </div>
  );
};

export default Kontak;

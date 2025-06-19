'use client';

import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const Beranda = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 px-6 py-8 font-serif transition-all duration-300">
      {/* Header */}
      <header className="flex justify-between items-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-green-800">Desa Harmoni</h1>

        {/* Desktop Navigation */}
        <nav className="space-x-4 text-green-700 font-medium hidden md:block">
          <Link href="/">Beranda</Link>
          <Link href="/tentang">Tentang</Link>
          <Link href="/potensi">Potensi</Link>
          <Link href="/kontak">Kontak</Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-green-700"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="flex flex-col mb-8 space-y-2 text-green-700 md:hidden">
          <Link href="/">Beranda</Link>
          <Link href="/tentang">Tentang</Link>
          <Link href="/potensi">Potensi</Link>
          <Link href="/kontak">Kontak</Link>
        </nav>
      )}

      {/* Main Content */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        {/* Text Section */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-6 leading-snug">
            Selamat Datang di<br />
            <span className="text-green-600">Website Desa Harmoni</span>
          </h2>
          <p className="text-gray-700 text-lg md:text-xl mb-6 leading-relaxed">
            Desa Harmoni adalah desa yang asri, alami, dan penuh potensi. Dengan semangat gotong royong,
            kami melangkah bersama membangun masa depan yang berkelanjutan.
          </p>
          <Link
            href="/tentang"
            className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full shadow-lg transition-transform duration-300 hover:scale-105"
          >
            Jelajahi Lebih Lanjut <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2">
          <Image
            src="/desa.jpg"
            alt="Pemandangan Desa Harmoni"
            width={600}
            height={400}
            className="rounded-3xl shadow-2xl w-full h-auto object-cover max-h-[450px] hover:scale-105 transition-transform duration-300"
            priority
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-center text-sm text-gray-500">
        © 2025 <strong>Desa Harmoni</strong>. Dibuat dengan ❤️ oleh Pemuda Desa.
      </footer>
    </div>
  );
};

export default Beranda;

"use client";

import jsPDF from "jspdf";
import "jspdf-autotable"; // opsional kalau mau tabel


{/* Formulir Online */}
<motion.section
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.2 }}
  className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-teal-200/50 mt-12 sm:mt-16"
>
  <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-teal-900 mb-6 text-center">
    Formulir Online
  </h2>

  <form
    className="space-y-6"
    onSubmit={(e) => {
      e.preventDefault();

      const nama = (e.currentTarget.nama as HTMLInputElement).value;
      const nik = (e.currentTarget.nik as HTMLInputElement).value;
      const jenis = (e.currentTarget.jenis as HTMLSelectElement).value;
      const alamat = (e.currentTarget.alamat as HTMLTextAreaElement).value;

      const doc = new jsPDF();

      doc.setFontSize(18);
      doc.text("Formulir Permohonan Administrasi Desa", 20, 20);

      doc.setFontSize(12);
      doc.text(`Nama Lengkap : ${nama}`, 20, 40);
      doc.text(`NIK          : ${nik}`, 20, 50);
      doc.text(`Jenis Permohonan : ${jenis}`, 20, 60);
      doc.text("Alamat:", 20, 70);

      doc.setFontSize(11);
      doc.text(alamat, 20, 80, { maxWidth: 170 });

      doc.save(`Formulir_${nama}.pdf`);
    }}
  >
    {/* Nama */}
    <div>
      <label htmlFor="nama" className="block text-sm font-semibold text-teal-800 mb-2">
        Nama Lengkap
      </label>
      <input
        type="text"
        id="nama"
        name="nama"
        required
        className="w-full px-4 py-2 border border-teal-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
        placeholder="Masukkan nama lengkap"
      />
    </div>

    {/* NIK */}
    <div>
      <label htmlFor="nik" className="block text-sm font-semibold text-teal-800 mb-2">
        Nomor Induk Kependudukan (NIK)
      </label>
      <input
        type="text"
        id="nik"
        name="nik"
        required
        className="w-full px-4 py-2 border border-teal-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
        placeholder="Masukkan NIK sesuai KTP"
      />
    </div>

    {/* Jenis Permohonan */}
    <div>
      <label htmlFor="jenis" className="block text-sm font-semibold text-teal-800 mb-2">
        Jenis Permohonan
      </label>
      <select
        id="jenis"
        name="jenis"
        required
        className="w-full px-4 py-2 border border-teal-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
      >
        <option value="">-- Pilih Jenis Permohonan --</option>
        <option value="KTP">KTP</option>
        <option value="KK">Kartu Keluarga (KK)</option>
        <option value="SKU">Surat Keterangan Usaha</option>
        <option value="SKL">Surat Keterangan Lahir</option>
        <option value="Lainnya">Lainnya</option>
      </select>
    </div>

    {/* Alamat */}
    <div>
      <label htmlFor="alamat" className="block text-sm font-semibold text-teal-800 mb-2">
        Alamat Lengkap
      </label>
      <textarea
        id="alamat"
        name="alamat"
        rows={3}
        required
        className="w-full px-4 py-2 border border-teal-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
        placeholder="Masukkan alamat lengkap sesuai domisili"
      ></textarea>
    </div>

    {/* Tombol Buat PDF */}
    <div className="flex justify-center">
      <button
        type="submit"
        className="bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-coral-400 transition-colors duration-300 shadow-md"
      >
        Buat PDF
      </button>
    </div>
  </form>
</motion.section>

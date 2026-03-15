'use client';

import { FC, ReactElement, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ILowonganDiluar } from '../../../hooks/lowongan-diluar/constant';
import { saveLamaran } from '../../../hooks/lowongan-diluar/storage';

interface ApplyLowonganModuleProps {
  data: ILowonganDiluar;
}

export const ApplyLowonganModule: FC<ApplyLowonganModuleProps> = ({
  data,
}): ReactElement => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    coverLetterFile: null as File | null,
    coverLetterLink: '',
    resume: null as File | null,
    portfolio: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name } = e.target;
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, [name]: e.target.files![0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate cover letter
    if (!formData.coverLetterFile && !formData.coverLetterLink) {
      alert('Harap upload file surat lamaran atau masukkan link surat lamaran');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Generate unique ID
    const lamaranId = `lamaran_${Date.now()}`;

    // Save to localStorage
    saveLamaran({
      id: lamaranId,
      lowonganId: data.id,
      judul: data.judul,
      perusahaan: data.perusahaan,
      negara: data.negara,
      kota: data.kota,
      tipeKontrak: data.tipe_kontrak,
      tanggalLamar: new Date().toISOString().split('T')[0],
      status: 'pending',
      catatan:
        'Lamaran Anda sedang diproses. Tim HR akan menghubungi Anda segera.',
      namaLengkap: formData.fullName,
      email: formData.email,
      nomorTelepon: formData.phone,
      cvFileName: formData.resume?.name || 'CV.pdf',
      portfolioLink: formData.portfolio || undefined,
      suratLamaranFileName: formData.coverLetterFile?.name || undefined,
      suratLamaranLink: formData.coverLetterLink || undefined,
    });

    // Redirect to success page with job info
    const params = new URLSearchParams({
      job: data.judul,
      company: data.perusahaan,
    });
    router.push(`/lowongan-diluar/apply/success?${params.toString()}`);
  };

  const isJepang = data.negara === 'Jepang';

  return (
    <main className="bg-neutral-50 min-h-screen pt-4 pb-20">
      <div className="max-w-4xl mx-auto px-5">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm font-semibold text-neutral-500 hover:text-[#8C1712] transition-colors mb-6"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Kembali
        </button>

        {/* Header */}
        <div className="bg-[#C33149] rounded-3xl p-8 mb-8 shadow-lg">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-extrabold shadow-lg bg-white/20 text-white border-2 border-white/30">
              {data.perusahaan.charAt(0)}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-extrabold mb-2 text-white">
                Lamar Pekerjaan
              </h1>
              <p className="text-xl font-semibold text-white/95 mb-1">
                {data.judul}
              </p>
              <p className="text-white/80">
                {data.perusahaan} • {data.kota}, {data.negara}
              </p>
            </div>
          </div>
        </div>

        {/* Job Description Summary */}
        <div className="bg-white rounded-3xl p-8 mb-8 border border-neutral-200 shadow-sm">
          <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-2">
            <svg
              className="w-6 h-6 text-[#8C1712]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            Tentang Posisi Ini
          </h2>
          <p className="text-neutral-600 leading-relaxed mb-6">
            {data.deskripsi_lengkap || data.deskripsi}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tanggung Jawab */}
            {data.tanggung_jawab && data.tanggung_jawab.length > 0 && (
              <div className="bg-white rounded-2xl p-5 border border-neutral-200">
                <h3 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#8C1712] rounded-full"></span>
                  Tanggung Jawab Utama
                </h3>
                <ul className="space-y-2 text-sm text-neutral-600">
                  {data.tanggung_jawab.slice(0, 4).map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-[#8C1712] mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                  {data.tanggung_jawab.length > 4 && (
                    <li className="text-[#8C1712] font-semibold text-xs">
                      +{data.tanggung_jawab.length - 4} lainnya
                    </li>
                  )}
                </ul>
              </div>
            )}

            {/* Kualifikasi */}
            {data.kualifikasi && data.kualifikasi.length > 0 && (
              <div className="bg-white rounded-2xl p-5 border border-neutral-200">
                <h3 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#8C1712] rounded-full"></span>
                  Kualifikasi Dibutuhkan
                </h3>
                <ul className="space-y-2 text-sm text-neutral-600">
                  {data.kualifikasi.slice(0, 4).map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-[#8C1712] mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                  {data.kualifikasi.length > 4 && (
                    <li className="text-[#8C1712] font-semibold text-xs">
                      +{data.kualifikasi.length - 4} lainnya
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>

          {/* Benefits Preview */}
          {data.benefit && data.benefit.length > 0 && (
            <div className="mt-6 bg-gradient-to-r from-[#8C1712]/5 to-[#AC1F18]/5 rounded-2xl p-5 border border-[#8C1712]/10">
              <h3 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-[#8C1712]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
                Benefit & Fasilitas
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.benefit.slice(0, 5).map((item, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-white rounded-lg text-xs font-semibold text-neutral-700 border border-neutral-200"
                  >
                    ✓ {item}
                  </span>
                ))}
                {data.benefit.length > 5 && (
                  <span className="px-3 py-1.5 bg-[#8C1712] text-white rounded-lg text-xs font-semibold">
                    +{data.benefit.length - 5} lainnya
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-neutral-50 rounded-3xl p-8 border border-neutral-200">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">
              Informasi Pribadi
            </h2>

            <div className="space-y-5">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-semibold text-neutral-700 mb-2"
                >
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#8C1712] focus:border-transparent transition-all"
                  placeholder="Masukkan nama lengkap Anda"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-neutral-700 mb-2"
                >
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#8C1712] focus:border-transparent transition-all"
                  placeholder="email@example.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-neutral-700 mb-2"
                >
                  Nomor Telepon <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#8C1712] focus:border-transparent transition-all"
                  placeholder="+62 812 3456 7890"
                />
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="bg-neutral-50 rounded-3xl p-8 border border-neutral-200">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">
              Dokumen Pendukung
            </h2>

            <div className="space-y-5">
              {/* Resume */}
              <div>
                <label
                  htmlFor="resume"
                  className="block text-sm font-semibold text-neutral-700 mb-2"
                >
                  Upload CV/Resume <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="file"
                    id="resume"
                    name="resume"
                    required
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#8C1712] focus:border-transparent transition-all file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#8C1712] file:text-white hover:file:bg-[#6B100C] file:cursor-pointer"
                  />
                </div>
                <p className="text-xs text-neutral-500 mt-2">
                  Format: PDF, DOC, DOCX (Max 5MB)
                </p>
              </div>

              {/* Portfolio */}
              <div>
                <label
                  htmlFor="portfolio"
                  className="block text-sm font-semibold text-neutral-700 mb-2"
                >
                  Link Portfolio/LinkedIn (Opsional)
                </label>
                <input
                  type="url"
                  id="portfolio"
                  name="portfolio"
                  value={formData.portfolio}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#8C1712] focus:border-transparent transition-all"
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>
            </div>
          </div>

          {/* Cover Letter */}
          <div className="bg-neutral-50 rounded-3xl p-8 border border-neutral-200">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">
              Surat Lamaran
            </h2>

            <div className="space-y-5">
              {/* Cover Letter File Upload */}
              <div>
                <label
                  htmlFor="coverLetterFile"
                  className="block text-sm font-semibold text-neutral-700 mb-2"
                >
                  Upload Surat Lamaran (PDF)
                </label>
                <div className="relative">
                  <input
                    type="file"
                    id="coverLetterFile"
                    name="coverLetterFile"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#8C1712] focus:border-transparent transition-all file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#8C1712] file:text-white hover:file:bg-[#6B100C] file:cursor-pointer"
                  />
                </div>
                <p className="text-xs text-neutral-500 mt-2">
                  Format: PDF (Max 5MB)
                </p>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-neutral-300"></div>
                <span className="text-sm font-semibold text-neutral-500">
                  ATAU
                </span>
                <div className="flex-1 h-px bg-neutral-300"></div>
              </div>

              {/* Cover Letter Link */}
              <div>
                <label
                  htmlFor="coverLetterLink"
                  className="block text-sm font-semibold text-neutral-700 mb-2"
                >
                  Link Surat Lamaran (Google Drive, Dropbox, dll)
                </label>
                <input
                  type="url"
                  id="coverLetterLink"
                  name="coverLetterLink"
                  value={formData.coverLetterLink}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#8C1712] focus:border-transparent transition-all"
                  placeholder="https://drive.google.com/file/..."
                />
                <p className="text-xs text-neutral-500 mt-2">
                  Pastikan link dapat diakses oleh publik
                </p>
              </div>

              {/* Validation Message */}
              {!formData.coverLetterFile && !formData.coverLetterLink && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                  <p className="text-sm text-yellow-800 font-medium">
                    ⚠️ Harap upload file surat lamaran atau masukkan link surat
                    lamaran
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 py-4 rounded-xl border-2 border-neutral-300 text-neutral-700 font-bold hover:bg-neutral-100 transition-all"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-4 rounded-xl bg-gradient-to-r from-[#AC1F18] to-[#8C1712] text-white font-bold hover:to-[#6B100C] transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Mengirim...' : 'Kirim Lamaran'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

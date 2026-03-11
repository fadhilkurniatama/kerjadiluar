'use client';

import { FC, ReactElement, useState } from 'react';
import { BaseLayout } from '../../../components/layouts/base';
import { LayoutFooter } from '../../../components/footer/footer-layout/footer';
import Link from 'next/link';
import {
  User,
  Mail,
  Phone,
  FileText,
  Upload,
  CheckCircle,
  ArrowLeft,
} from 'lucide-react';

export const ProsesVisaModule: FC = (): ReactElement => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    visaType: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        visaType: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <BaseLayout title="Proses Pengajuan Visa">
      {/* Hero Section */}
      <section className="relative w-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-red-base overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/70 via-neutral-800/60 to-red-base/70" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-16 text-center">
          <span className="inline-block bg-red-base/20 border border-red-base/40 text-red-base text-[12px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            Pengajuan Visa
          </span>
          <h1 className="text-white text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            Mulai <span className="text-yellow-400">Proses Visa</span>
          </h1>
          <p className="text-neutral-300 text-[16px] max-w-[700px] mx-auto leading-relaxed">
            Isi formulir di bawah ini untuk memulai proses pengajuan visa Anda.
            Tim kami akan menghubungi Anda dalam 1x24 jam.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="w-full bg-neutral-50 py-16 px-6">
        <div className="max-w-[800px] mx-auto">
          {/* Back Button */}
          <Link
            href="/visa-izin-tinggal"
            className="inline-flex items-center gap-2 text-neutral-600 hover:text-red-base text-[14px] font-medium mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Daftar Visa
          </Link>

          {/* Form Card */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-neutral-200">
            <h2 className="text-neutral-900 text-2xl font-extrabold mb-6">
              Formulir Pengajuan Visa
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-neutral-700 text-[14px] font-semibold mb-2"
                >
                  Nama Lengkap <span className="text-red-base">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full pl-11 pr-4 py-3 border-2 border-neutral-300 rounded-xl focus:outline-none focus:border-red-base transition-colors text-[14px]"
                    placeholder="Masukkan nama lengkap Anda"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-neutral-700 text-[14px] font-semibold mb-2"
                >
                  Email <span className="text-red-base">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-11 pr-4 py-3 border-2 border-neutral-300 rounded-xl focus:outline-none focus:border-red-base transition-colors text-[14px]"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-neutral-700 text-[14px] font-semibold mb-2"
                >
                  Nomor Telepon <span className="text-red-base">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full pl-11 pr-4 py-3 border-2 border-neutral-300 rounded-xl focus:outline-none focus:border-red-base transition-colors text-[14px]"
                    placeholder="08xxxxxxxxxx"
                  />
                </div>
              </div>

              {/* Visa Type */}
              <div>
                <label
                  htmlFor="visaType"
                  className="block text-neutral-700 text-[14px] font-semibold mb-2"
                >
                  Jenis Visa <span className="text-red-base">*</span>
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <select
                    id="visaType"
                    name="visaType"
                    value={formData.visaType}
                    onChange={handleChange}
                    required
                    className="w-full pl-11 pr-4 py-3 border-2 border-neutral-300 rounded-xl focus:outline-none focus:border-red-base transition-colors text-[14px] appearance-none bg-white"
                  >
                    <option value="">Pilih jenis visa</option>
                    <option value="Working Visa - Jepang">
                      Working Visa - Jepang
                    </option>
                    <option value="Student Visa - Jepang">
                      Student Visa - Jepang
                    </option>
                    <option value="Technical Intern Training Visa - Jepang">
                      Technical Intern Training Visa - Jepang
                    </option>
                    <option value="Specified Skilled Worker Visa - Jepang">
                      Specified Skilled Worker Visa - Jepang
                    </option>
                    <option value="E-7 Visa (Skilled Worker) - Korea Selatan">
                      E-7 Visa (Skilled Worker) - Korea Selatan
                    </option>
                    <option value="D-2 Visa (Student) - Korea Selatan">
                      D-2 Visa (Student) - Korea Selatan
                    </option>
                    <option value="D-4 Visa (Language Training) - Korea Selatan">
                      D-4 Visa (Language Training) - Korea Selatan
                    </option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-neutral-700 text-[14px] font-semibold mb-2"
                >
                  Pesan / Pertanyaan (Opsional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-neutral-300 rounded-xl focus:outline-none focus:border-red-base transition-colors text-[14px] resize-none"
                  placeholder="Tulis pesan atau pertanyaan Anda di sini..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-red-base text-white font-bold text-[15px] py-4 rounded-xl hover:bg-yellow-400 hover:text-neutral-900 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                Kirim Pengajuan
              </button>
            </form>
          </div>

          {/* Info Box */}
          <div className="mt-8 bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <Upload className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-blue-900 font-bold text-[15px] mb-2">
                  Langkah Selanjutnya
                </h3>
                <ul className="space-y-2 text-blue-800 text-[13px]">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>
                      Tim kami akan menghubungi Anda dalam 1x24 jam untuk
                      verifikasi data
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>
                      Siapkan dokumen-dokumen yang diperlukan sesuai jenis visa
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>
                      Konsultasi gratis dengan tim kami untuk proses selanjutnya
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LayoutFooter />
    </BaseLayout>
  );
};

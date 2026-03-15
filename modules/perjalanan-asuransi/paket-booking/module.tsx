'use client';

import { FC, ReactElement, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Calendar, User, Mail, Phone, Building2, CheckCircle2 } from 'lucide-react';
import { IPaketAsuransi } from '../../../hooks/perjalanan-asuransi/constant';
import { Header, Footer } from '../components';

interface BookingPaketModuleProps {
  data: IPaketAsuransi;
}

export const BookingPaketModule: FC<BookingPaketModuleProps> = ({ data }): ReactElement => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    nik: '',
    tanggalMulai: '',
    alamat: '',
    catatanTambahan: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.nik || !formData.tanggalMulai) {
      alert('Harap lengkapi semua field yang wajib diisi');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Redirect to success page
    const params = new URLSearchParams({
      paket: data.namaPaket,
      provider: data.provider,
      date: formData.tanggalMulai,
    });
    router.push(`/perjalanan-asuransi/paket-booking/success?${params.toString()}`);
  };

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <>
      <Header />
      <main className="bg-[#FCF9F2] min-h-screen pt-4 pb-20">
        <div className="max-w-6xl mx-auto px-5">
          {/* Back Button */}
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm font-semibold text-neutral-500 hover:text-[#C33149] transition-colors mb-6"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Kembali
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2">
              {/* Header */}
              <div className="bg-gradient-to-r from-[#C33149] to-[#9c2739] rounded-3xl p-8 mb-8 shadow-lg">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg bg-white/20 border-2 border-white/30">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h1 className="text-3xl font-extrabold mb-2 text-white">
                      Pembelian Paket Asuransi
                    </h1>
                    <p className="text-xl font-semibold text-white/95 mb-1">
                      {data.namaPaket}
                    </p>
                    <p className="text-white/80">{data.provider}</p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Data Pemesan */}
                <div className="bg-white rounded-3xl p-8 border border-neutral-200 shadow-sm">
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                    <User className="w-6 h-6 text-[#C33149]" />
                    Data Pemesan
                  </h2>

                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-semibold text-neutral-700 mb-2">
                        Nama Lengkap <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Masukkan nama lengkap sesuai KTP"
                        className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:border-[#C33149] focus:outline-none transition"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-neutral-700 mb-2">
                          Email <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="email@example.com"
                            className="w-full pl-11 pr-4 py-3 border-2 border-neutral-200 rounded-xl focus:border-[#C33149] focus:outline-none transition"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-neutral-700 mb-2">
                          Nomor Telepon <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="08xxxxxxxxxx"
                            className="w-full pl-11 pr-4 py-3 border-2 border-neutral-200 rounded-xl focus:border-[#C33149] focus:outline-none transition"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-neutral-700 mb-2">
                          NIK <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="nik"
                          value={formData.nik}
                          onChange={handleInputChange}
                          placeholder="16 digit NIK"
                          maxLength={16}
                          className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:border-[#C33149] focus:outline-none transition"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-neutral-700 mb-2">
                          Tanggal Mulai <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          name="tanggalMulai"
                          value={formData.tanggalMulai}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:border-[#C33149] focus:outline-none transition"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-neutral-700 mb-2">
                        Alamat Lengkap
                      </label>
                      <textarea
                        name="alamat"
                        value={formData.alamat}
                        onChange={handleInputChange}
                        placeholder="Masukkan alamat lengkap"
                        rows={3}
                        className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:border-[#C33149] focus:outline-none transition resize-none"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-[#C33149] to-[#9c2739] text-white font-bold text-lg rounded-xl hover:shadow-lg hover:shadow-[#C33149]/30 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Memproses...' : 'Konfirmasi Pembelian'}
                </button>
              </form>
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-3xl p-6 border-2 border-neutral-200 shadow-md sticky top-4">
                <h3 className="text-xl font-bold text-neutral-800 mb-4">
                  Ringkasan Paket
                </h3>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3 p-3 bg-neutral-50 rounded-xl">
                    <Shield className="w-5 h-5 text-[#C33149] flex-shrink-0" />
                    <div>
                      <p className="text-xs text-neutral-500">Nama Paket</p>
                      <p className="text-sm font-bold text-neutral-800">
                        {data.namaPaket}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-neutral-50 rounded-xl">
                    <Building2 className="w-5 h-5 text-[#C33149] flex-shrink-0" />
                    <div>
                      <p className="text-xs text-neutral-500">Provider</p>
                      <p className="text-sm font-bold text-neutral-800">
                        {data.provider}
                      </p>
                    </div>
                  </div>

                  {formData.tanggalMulai && (
                    <div className="flex items-center gap-3 p-3 bg-neutral-50 rounded-xl">
                      <Calendar className="w-5 h-5 text-[#C33149] flex-shrink-0" />
                      <div>
                        <p className="text-xs text-neutral-500">Tanggal Mulai</p>
                        <p className="text-sm font-bold text-neutral-800">
                          {new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(new Date(formData.tanggalMulai))}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t-2 border-neutral-200 pt-4 mb-4">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-sm text-neutral-600">
                      Premi ({data.masaBerlaku})
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-[#C33149]">
                      {formatCurrency(data.premiBulanan)}
                    </span>
                    <span className="text-xs text-neutral-500">/bulan</span>
                  </div>
                </div>

                <div className="space-y-2 mt-4">
                  <p className="text-xs font-semibold text-neutral-700 mb-2">Tercover:</p>
                  {data.coverage.map((c, i) => (
                    <div key={i} className="flex items-center gap-2">
                       <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                       <span className="text-xs text-neutral-600">{c}</span>
                    </div>
                  ))}
                </div>

                <div
                  className={`mt-4 px-3 py-2 rounded-lg text-xs font-semibold text-center ${
                    data.badge === 'Wajib'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-orange-100 text-orange-700'
                  }`}
                >
                  Asuransi {data.badge}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

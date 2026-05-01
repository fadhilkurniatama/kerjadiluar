'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, Phone, GraduationCap, Clock, MessageSquare, CheckCircle, Settings, Target, Star, Globe, Briefcase } from 'lucide-react';
import { usePelatihanDetail } from '../../../hooks/pelatihan/hook';

interface Props {
    id: string;
}

export const PelatihanDaftarModule: React.FC<Props> = ({ id }) => {
    const router = useRouter();
    const { data: response, isLoading } = usePelatihanDetail(id);
    const pelatihan = response?.data;
    
    const [formData, setFormData] = useState({
        namaLengkap: '',
        email: '',
        nomorTelepon: '',
        pendidikanTerakhir: '',
        pengalamanKerja: '',
        motivasi: '',
        jadwalPreferensi: 'pagi',
        persetujuan: false,
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!pelatihan) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Pelatihan Tidak Ditemukan</h2>
                    <p className="text-gray-600 mb-6">Pelatihan yang Anda cari tidak tersedia.</p>
                    <button
                        onClick={() => router.push('/pelatihan')}
                        className="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl font-semibold"
                    >
                        Kembali ke Daftar Pelatihan
                    </button>
                </div>
            </div>
        );
    }

    // Check if pelatihan is full
    const isFull = 0 >= pelatihan.kapasitas;
    
    if (isFull) {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ background: '#f5f3ee' }}>
                <div className="text-center bg-white p-12 rounded-3xl shadow-2xl max-w-md">
                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">Pelatihan Sudah Penuh</h2>
                    <p className="text-gray-600 mb-8">
                        Maaf, pelatihan <strong>{pelatihan.judul}</strong> sudah mencapai kapasitas maksimal.
                    </p>
                    <button
                        onClick={() => router.push('/pelatihan')}
                        className="px-8 py-4 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl font-bold hover:shadow-lg transition-all"
                    >
                        Lihat Pelatihan Lainnya
                    </button>
                </div>
            </div>
        );
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulasi API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Redirect ke halaman sukses
        router.push(`/pelatihan/${id}/daftar/sukses`);
    };

    return (
        <div className="min-h-screen relative" style={{ background: '#faf6f0' }}>
            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
                <div className="absolute top-20 left-10 w-72 h-72 bg-red-100 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-100 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-purple-100 rounded-full blur-3xl" />
            </div>

            {/* Header with gradient background + image */}
            <div className="relative bg-cover bg-center overflow-hidden" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/invitation/poster-1.png)' }}>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(192,57,43,0.3) 0%, rgba(231,76,60,0.1) 40%, rgba(216,27,96,0.2) 100%)' }} />
                
                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #fff 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }} />
                
                <div className="relative container mx-auto px-4 py-12 max-w-4xl">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-white/90 hover:text-white mb-6 transition-all hover:gap-3 group"
                    >
                        <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                        <span className="font-semibold">Kembali</span>
                    </button>

                    <div className="text-center mb-8">
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 mb-5 rounded-full text-sm font-bold bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-lg">
                            <CheckCircle className="w-4 h-4" />
                            <span>Pendaftaran Pelatihan</span>
                        </div>
                        
                        <h1 className="text-4xl md:text-5xl font-black text-white mb-4 drop-shadow-lg">
                            Tingkatkan Skill Anda!
                        </h1>
                        <div className="max-w-2xl mx-auto">
                            <p className="text-2xl font-bold text-white/95 mb-2">{pelatihan.judul}</p>
                            <p className="text-white/80 text-lg mb-4">{pelatihan.deskripsi}</p>
                            <div className="flex items-center justify-center gap-4 text-white/90 text-sm">
                                <span className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {pelatihan.durasi}
                                </span>
                                <span>•</span>
                                <span className="flex items-center gap-1">
                                    <User className="w-4 h-4" />
                                    {pelatihan.instruktur}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Bottom straight edge */}
                <div className="absolute bottom-0 left-0 right-0 h-2" style={{ background: '#faf6f0' }} />
            </div>

            {/* Form Container */}
            <div className="relative container mx-auto px-4 pb-16 max-w-4xl">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                    {/* Progress Steps */}
                    <div className="bg-gradient-to-r from-red-600 via-pink-600 to-red-500 px-8 py-6">
                        <div className="flex items-center justify-between max-w-2xl mx-auto">
                            {[
                                { num: '1', label: 'Data Diri', icon: <User className="w-5 h-5" /> },
                                { num: '2', label: 'Preferensi', icon: <Settings className="w-5 h-5" /> },
                                { num: '3', label: 'Konfirmasi', icon: <CheckCircle className="w-5 h-5" /> }
                            ].map((step, idx) => (
                                <div key={idx} className="flex items-center">
                                    <div className="flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white flex items-center justify-center text-white font-black mb-2 shadow-lg">
                                            {step.icon}
                                        </div>
                                        <span className="text-white text-xs font-semibold hidden sm:block">{step.label}</span>
                                    </div>
                                    {idx < 2 && (
                                        <div className="w-12 sm:w-16 md:w-24 h-1 bg-white/30 mx-2 rounded-full" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="p-6 sm:p-8 md:p-12">
                        {/* Section 1: Data Diri */}
                        <div className="mb-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-white font-black shadow-lg">
                                    1
                                </div>
                                <h2 className="text-2xl font-black text-gray-900">Data Diri</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Nama Lengkap */}
                                <div className="md:col-span-2">
                                    <label htmlFor="namaLengkap" className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <User className="w-4 h-4 text-red-600" />
                                        Nama Lengkap <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="namaLengkap"
                                        name="namaLengkap"
                                        required
                                        value={formData.namaLengkap}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all text-gray-900 font-medium placeholder:text-gray-400"
                                        placeholder="Masukkan nama lengkap Anda"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <Mail className="w-4 h-4 text-red-600" />
                                        Email <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all text-gray-900 font-medium placeholder:text-gray-400"
                                        placeholder="nama@email.com"
                                    />
                                </div>

                                {/* Nomor Telepon */}
                                <div>
                                    <label htmlFor="nomorTelepon" className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <Phone className="w-4 h-4 text-red-600" />
                                        Nomor Telepon <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        id="nomorTelepon"
                                        name="nomorTelepon"
                                        required
                                        value={formData.nomorTelepon}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all text-gray-900 font-medium placeholder:text-gray-400"
                                        placeholder="08xxxxxxxxxx"
                                    />
                                </div>

                                {/* Pendidikan Terakhir */}
                                <div>
                                    <label htmlFor="pendidikanTerakhir" className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <GraduationCap className="w-4 h-4 text-red-600" />
                                        Pendidikan Terakhir <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        id="pendidikanTerakhir"
                                        name="pendidikanTerakhir"
                                        required
                                        value={formData.pendidikanTerakhir}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all text-gray-900 font-medium bg-white cursor-pointer"
                                    >
                                        <option value="">Pilih pendidikan terakhir</option>
                                        <option value="SMA/SMK">SMA/SMK</option>
                                        <option value="D3">D3</option>
                                        <option value="S1">S1</option>
                                        <option value="S2">S2</option>
                                        <option value="S3">S3</option>
                                    </select>
                                </div>

                                {/* Pengalaman Kerja */}
                                <div>
                                    <label htmlFor="pengalamanKerja" className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <Briefcase className="w-4 h-4 text-red-600" />
                                        Pengalaman Kerja <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        id="pengalamanKerja"
                                        name="pengalamanKerja"
                                        required
                                        value={formData.pengalamanKerja}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all text-gray-900 font-medium bg-white cursor-pointer"
                                    >
                                        <option value="">Pilih pengalaman kerja</option>
                                        <option value="Belum Ada">Belum Ada Pengalaman</option>
                                        <option value="< 1 Tahun">Kurang dari 1 Tahun</option>
                                        <option value="1-3 Tahun">1-3 Tahun</option>
                                        <option value="3-5 Tahun">3-5 Tahun</option>
                                        <option value="> 5 Tahun">Lebih dari 5 Tahun</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="relative my-10">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t-2 border-gray-100"></div>
                            </div>
                            <div className="relative flex justify-center">
                                <span className="bg-white px-4">
                                    <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                                </span>
                            </div>
                        </div>

                        {/* Section 2: Preferensi */}
                        <div className="mb-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-white font-black shadow-lg">
                                    2
                                </div>
                                <h2 className="text-2xl font-black text-gray-900">Preferensi Pelatihan</h2>
                            </div>

                            <div className="space-y-6">
                                {/* Jadwal Preferensi */}
                                <div>
                                    <label htmlFor="jadwalPreferensi" className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <Clock className="w-4 h-4 text-red-600" />
                                        Jadwal Preferensi <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        id="jadwalPreferensi"
                                        name="jadwalPreferensi"
                                        required
                                        value={formData.jadwalPreferensi}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all text-gray-900 font-medium bg-white cursor-pointer"
                                    >
                                        <option value="pagi">Pagi (08:00 - 12:00)</option>
                                        <option value="siang">Siang (13:00 - 17:00)</option>
                                        <option value="malam">Malam (18:00 - 21:00)</option>
                                    </select>
                                </div>

                                {/* Motivasi */}
                                <div>
                                    <label htmlFor="motivasi" className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <MessageSquare className="w-4 h-4 text-red-600" />
                                        Motivasi Mengikuti Pelatihan <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        id="motivasi"
                                        name="motivasi"
                                        required
                                        value={formData.motivasi}
                                        onChange={handleChange}
                                        rows={5}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all resize-none text-gray-900 font-medium placeholder:text-gray-400"
                                        placeholder="Ceritakan motivasi Anda mengikuti pelatihan ini... Apa yang ingin Anda capai?"
                                    />
                                    <p className="text-xs text-gray-500 mt-2">Minimal 50 karakter</p>
                                </div>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="relative my-10">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t-2 border-gray-100"></div>
                            </div>
                            <div className="relative flex justify-center">
                                <span className="bg-white px-4">
                                    <Target className="w-6 h-6 text-red-600" />
                                </span>
                            </div>
                        </div>

                        {/* Section 3: Konfirmasi */}
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-white font-black shadow-lg">
                                    3
                                </div>
                                <h2 className="text-2xl font-black text-gray-900">Konfirmasi</h2>
                            </div>

                            {/* Persetujuan */}
                            <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl border-2 border-red-200">
                                <input
                                    type="checkbox"
                                    id="persetujuan"
                                    name="persetujuan"
                                    required
                                    checked={formData.persetujuan}
                                    onChange={handleChange}
                                    className="mt-1 w-5 h-5 text-red-600 border-2 border-gray-300 rounded focus:ring-red-500 cursor-pointer"
                                />
                                <label htmlFor="persetujuan" className="text-sm text-gray-700 leading-relaxed cursor-pointer">
                                    <span className="font-bold text-gray-900">Saya menyetujui</span> syarat dan ketentuan yang berlaku serta bersedia mengikuti pelatihan ini dengan <span className="font-bold text-red-600">komitmen penuh</span> untuk meningkatkan skill dan kompetensi saya.
                                </label>
                            </div>
                        </div>

                        {/* Submit Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-6">
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="flex-1 px-8 py-5 border-2 border-gray-300 text-gray-700 rounded-2xl font-bold hover:bg-gray-50 hover:border-gray-400 transition-all text-lg"
                            >
                                ← Batal
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex-1 px-8 py-5 bg-gradient-to-r from-red-600 via-pink-600 to-red-500 text-white rounded-2xl font-black hover:shadow-2xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-xl text-lg relative overflow-hidden group"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    {isSubmitting ? (
                                        <>
                                            <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Memproses...
                                        </>
                                    ) : (
                                        <>
                                            <CheckCircle className="w-5 h-5" />
                                            Daftar Pelatihan
                                        </>
                                    )}
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </button>
                        </div>
                    </form>
                </div>

                {/* Info Box */}
                <div className="mt-8 bg-white/95 backdrop-blur-sm border-2 border-blue-200 rounded-2xl p-6 shadow-xl">
                    <div className="flex gap-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <CheckCircle className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <h3 className="font-black text-blue-900 mb-3 text-lg">Informasi Penting</h3>
                            <ul className="text-sm text-blue-800 space-y-2">
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                    <span>Setelah mendaftar, Anda akan menerima <strong>email konfirmasi</strong></span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                    <span>Tim kami akan menghubungi Anda dalam <strong>1x24 jam</strong></span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                    <span>Pastikan data yang diisi sudah <strong>benar dan lengkap</strong></span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                    <span>Sisa kuota: <strong>{pelatihan.kapasitas - 0} dari {pelatihan.kapasitas} peserta</strong></span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

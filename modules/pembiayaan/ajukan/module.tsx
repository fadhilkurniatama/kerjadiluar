'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, Phone, GraduationCap, Briefcase, FileText, Upload, CheckCircle, DollarSign, Calendar, MapPin } from 'lucide-react';
import { usePembiayaan } from '../../../hooks/pembiayaan/hook';

interface Props {
    schemeId: string;
}

export const PembiayaanAjukanModule: React.FC<Props> = ({ schemeId }) => {
    const router = useRouter();
    const { schemes } = usePembiayaan();
    const scheme = schemes.find((s) => s.id === schemeId);
    
    const [formData, setFormData] = useState({
        namaLengkap: '',
        email: '',
        nomorTelepon: '',
        tempatLahir: '',
        tanggalLahir: '',
        alamat: '',
        pendidikanTerakhir: '',
        pekerjaan: '',
        penghasilan: '',
        jumlahPengajuan: '',
        tujuanPengajuan: '',
        dokumenKTP: null as File | null,
        dokumenPendukung: null as File | null,
        persetujuan: false,
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!scheme) {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ background: '#f5f3ee' }}>
                <div className="text-center bg-white p-12 rounded-3xl shadow-2xl max-w-md">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Skema Tidak Ditemukan</h2>
                    <p className="text-gray-600 mb-6">Skema pembiayaan yang Anda cari tidak tersedia.</p>
                    <button
                        onClick={() => router.push('/pembiayaan')}
                        className="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl font-semibold"
                    >
                        Kembali ke Pembiayaan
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

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
        const file = e.target.files?.[0] || null;
        setFormData(prev => ({
            ...prev,
            [fieldName]: file
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulasi API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Redirect ke halaman sukses
        router.push(`/pembiayaan/${schemeId}/ajukan/sukses`);
    };

    return (
        <div className="min-h-screen relative" style={{ background: '#faf6f0' }}>
            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
                <div className="absolute top-20 left-10 w-72 h-72 bg-red-100 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-100 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-purple-100 rounded-full blur-3xl" />
            </div>

            {/* Header */}
            <div className="relative bg-cover bg-center overflow-hidden" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/career/career-background.png)' }}>
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(192,57,43,0.3) 0%, rgba(231,76,60,0.1) 40%, rgba(216,27,96,0.2) 100%)' }} />
                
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
                            <span>Pengajuan Pembiayaan</span>
                        </div>
                        
                        <h1 className="text-4xl md:text-5xl font-black text-white mb-4 drop-shadow-lg">
                            Ajukan {scheme.nama}
                        </h1>
                        <p className="text-white/90 text-lg max-w-2xl mx-auto">
                            {scheme.deskripsi}
                        </p>
                    </div>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 h-2" style={{ background: '#faf6f0' }} />
            </div>

            {/* Form Container */}
            <div className="relative container mx-auto px-4 pb-16 max-w-4xl">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                    <form onSubmit={handleSubmit} className="p-6 sm:p-8 md:p-12">
                        {/* Section 1: Data Pribadi */}
                        <div className="mb-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-white font-black shadow-lg">
                                    1
                                </div>
                                <h2 className="text-2xl font-black text-gray-900">Data Pribadi</h2>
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
                                        placeholder="Masukkan nama lengkap sesuai KTP"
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

                                {/* Tempat Lahir */}
                                <div>
                                    <label htmlFor="tempatLahir" className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <MapPin className="w-4 h-4 text-red-600" />
                                        Tempat Lahir <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="tempatLahir"
                                        name="tempatLahir"
                                        required
                                        value={formData.tempatLahir}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all text-gray-900 font-medium placeholder:text-gray-400"
                                        placeholder="Kota tempat lahir"
                                    />
                                </div>

                                {/* Tanggal Lahir */}
                                <div>
                                    <label htmlFor="tanggalLahir" className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <Calendar className="w-4 h-4 text-red-600" />
                                        Tanggal Lahir <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="date"
                                        id="tanggalLahir"
                                        name="tanggalLahir"
                                        required
                                        value={formData.tanggalLahir}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all text-gray-900 font-medium bg-white"
                                    />
                                </div>

                                {/* Alamat */}
                                <div className="md:col-span-2">
                                    <label htmlFor="alamat" className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <MapPin className="w-4 h-4 text-red-600" />
                                        Alamat Lengkap <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        id="alamat"
                                        name="alamat"
                                        required
                                        value={formData.alamat}
                                        onChange={handleChange}
                                        rows={3}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all resize-none text-gray-900 font-medium placeholder:text-gray-400"
                                        placeholder="Alamat lengkap sesuai KTP"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="relative my-10">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t-2 border-gray-100"></div>
                            </div>
                        </div>

                        {/* Section 2: Data Pekerjaan & Keuangan */}
                        <div className="mb-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-white font-black shadow-lg">
                                    2
                                </div>
                                <h2 className="text-2xl font-black text-gray-900">Data Pekerjaan & Keuangan</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

                                {/* Pekerjaan */}
                                <div>
                                    <label htmlFor="pekerjaan" className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <Briefcase className="w-4 h-4 text-red-600" />
                                        Pekerjaan Saat Ini <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="pekerjaan"
                                        name="pekerjaan"
                                        required
                                        value={formData.pekerjaan}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all text-gray-900 font-medium placeholder:text-gray-400"
                                        placeholder="Contoh: Karyawan Swasta"
                                    />
                                </div>

                                {/* Penghasilan */}
                                <div>
                                    <label htmlFor="penghasilan" className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <DollarSign className="w-4 h-4 text-red-600" />
                                        Penghasilan per Bulan <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        id="penghasilan"
                                        name="penghasilan"
                                        required
                                        value={formData.penghasilan}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all text-gray-900 font-medium bg-white cursor-pointer"
                                    >
                                        <option value="">Pilih range penghasilan</option>
                                        <option value="< 3 juta">Kurang dari Rp 3.000.000</option>
                                        <option value="3-5 juta">Rp 3.000.000 - Rp 5.000.000</option>
                                        <option value="5-10 juta">Rp 5.000.000 - Rp 10.000.000</option>
                                        <option value="> 10 juta">Lebih dari Rp 10.000.000</option>
                                    </select>
                                </div>

                                {/* Jumlah Pengajuan */}
                                <div>
                                    <label htmlFor="jumlahPengajuan" className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <DollarSign className="w-4 h-4 text-red-600" />
                                        Jumlah Pengajuan <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="jumlahPengajuan"
                                        name="jumlahPengajuan"
                                        required
                                        value={formData.jumlahPengajuan}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all text-gray-900 font-medium placeholder:text-gray-400"
                                        placeholder="Contoh: Rp 10.000.000"
                                    />
                                    <p className="text-xs text-gray-500 mt-2">Range: {`Rp 0`} - {`Rp ${scheme.max_pinjaman.toLocaleString("id-ID")}`}</p>
                                </div>

                                {/* Tujuan Pengajuan */}
                                <div className="md:col-span-2">
                                    <label htmlFor="tujuanPengajuan" className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <FileText className="w-4 h-4 text-red-600" />
                                        Tujuan Pengajuan <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        id="tujuanPengajuan"
                                        name="tujuanPengajuan"
                                        required
                                        value={formData.tujuanPengajuan}
                                        onChange={handleChange}
                                        rows={4}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all resize-none text-gray-900 font-medium placeholder:text-gray-400"
                                        placeholder="Jelaskan tujuan dan rencana penggunaan dana pembiayaan..."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="relative my-10">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t-2 border-gray-100"></div>
                            </div>
                        </div>

                        {/* Section 3: Upload Dokumen */}
                        <div className="mb-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-white font-black shadow-lg">
                                    3
                                </div>
                                <h2 className="text-2xl font-black text-gray-900">Upload Dokumen</h2>
                            </div>

                            <div className="space-y-6">
                                {/* KTP */}
                                <div>
                                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <Upload className="w-4 h-4 text-red-600" />
                                        Foto KTP <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="file"
                                        accept="image/*,.pdf"
                                        onChange={(e) => handleFileChange(e, 'dokumenKTP')}
                                        required
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all text-gray-900 font-medium bg-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
                                    />
                                    <p className="text-xs text-gray-500 mt-2">Format: JPG, PNG, atau PDF (Max 2MB)</p>
                                </div>

                                {/* Dokumen Pendukung */}
                                <div>
                                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                                        <Upload className="w-4 h-4 text-red-600" />
                                        Dokumen Pendukung <span className="text-gray-500">(Opsional)</span>
                                    </label>
                                    <input
                                        type="file"
                                        accept="image/*,.pdf"
                                        onChange={(e) => handleFileChange(e, 'dokumenPendukung')}
                                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all text-gray-900 font-medium bg-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
                                    />
                                    <p className="text-xs text-gray-500 mt-2">Slip gaji, surat keterangan, atau dokumen lain yang relevan</p>
                                </div>
                            </div>
                        </div>

                        {/* Persetujuan */}
                        <div className="mb-8">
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
                                    <span className="font-bold text-gray-900">Saya menyatakan</span> bahwa data yang saya berikan adalah benar dan dapat dipertanggungjawabkan. Saya bersedia mengikuti proses verifikasi dan mematuhi syarat & ketentuan yang berlaku.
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
                                            Ajukan Sekarang
                                        </>
                                    )}
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

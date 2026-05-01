import React from 'react';
import { CreditCard, GraduationCap, Building, CheckCircle, ArrowRight } from 'lucide-react';
import { PembiayaanScheme } from '../../../hooks/pembiayaan/type';

interface PembiayaanCardProps {
    scheme: PembiayaanScheme;
    onApply: (schemeId: string) => void;
}

const tipeIconMap: Record<string, React.ElementType> = {
    cicilan: CreditCard,
    beasiswa: GraduationCap,
    sponsor: Building,
};

const tipeBadgeStyles: Record<string, string> = {
    cicilan: 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white',
    beasiswa: 'bg-gradient-to-r from-green-500 to-emerald-500 text-white',
    sponsor: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
};

export const PembiayaanCard: React.FC<PembiayaanCardProps> = ({ scheme, onApply }) => {
    const IconComponent = tipeIconMap[scheme.tipe] || CreditCard;
    const badgeStyle = tipeBadgeStyles[scheme.tipe] || tipeBadgeStyles['cicilan'];

    return (
        <div className="bg-white rounded-2xl overflow-hidden border-2 border-gray-200 hover:border-red-300 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-br from-red-50 to-pink-50 p-6 border-b-2 border-gray-100">
                <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center shadow-lg">
                        <IconComponent className="w-7 h-7 text-white" />
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase ${badgeStyle} shadow-md`}>
                        {scheme.bunga === 0 ? 'Tanpa Bunga' : `Bunga ${scheme.bunga}%`}
                    </span>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">{scheme.nama}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{scheme.deskripsi}</p>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col">
                {/* Max Pinjaman */}
                <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <p className="text-xs text-gray-500 mb-1 font-semibold uppercase">Maksimal Pinjaman</p>
                    <p className="text-lg font-bold text-gray-900">
                        Rp {scheme.max_pinjaman.toLocaleString('id-ID')}
                    </p>
                    {scheme.tenor_bulan > 0 && (
                        <p className="text-sm text-gray-500 mt-1">Tenor: {scheme.tenor_bulan} bulan</p>
                    )}
                </div>

                {/* Syarat & Ketentuan */}
                <div className="mb-6 flex-1">
                    <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-red-600" />
                        Syarat & Ketentuan
                    </h4>
                    <ul className="space-y-2">
                        {(scheme.syarat ?? []).map((req, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                                <span>{req}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* CTA Button */}
                <button
                    onClick={() => onApply(scheme.id)}
                    className="w-full px-6 py-4 bg-gradient-to-r from-red-600 via-pink-600 to-red-500 text-white rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2 group"
                >
                    Ajukan Sekarang
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
        </div>
    );
};

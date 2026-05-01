import Link from 'next/link';
import React from 'react';
import { Clock, Calendar, User, Languages, Settings, Users as UsersIcon } from 'lucide-react';
import { Pelatihan } from '../../../hooks/pelatihan/type';

export interface PelatihanCardProps {
    pelatihan: Pelatihan;
}

// Category icons and labels
const categoryInfo: Record<string, { icon: React.ReactNode; label: string; color: string }> = {
    bahasa: { icon: <Languages className="w-3 h-3" />, label: 'Bahasa', color: 'bg-blue-100 text-blue-700' },
    teknis: { icon: <Settings className="w-3 h-3" />, label: 'Teknis', color: 'bg-purple-100 text-purple-700' },
    budaya: { icon: <UsersIcon className="w-3 h-3" />, label: 'Budaya', color: 'bg-green-100 text-green-700' },
};

export const PelatihanCard: React.FC<PelatihanCardProps> = ({ pelatihan }) => {
    const defaultThumbnail = '/images/kerjadiluar/landingPage/career/career-background.png';
    const thumbnail = pelatihan.thumbnail || defaultThumbnail;
    const category = categoryInfo[pelatihan.kategori?.toLowerCase()] || categoryInfo['bahasa'];

    return (
        <Link href={`/pelatihan/${pelatihan.id}`} className="block h-full group">
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">

                {/* Thumbnail with overlay badges */}
                <div className="relative aspect-video overflow-hidden">
                    <img
                        src={thumbnail}
                        alt={pelatihan.judul}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                        }}
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                    {/* Badge Overlay - Free/Paid */}
                    <div className="absolute top-3 left-3">
                        {pelatihan.is_free ? (
                            <span className="px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold rounded-full shadow-lg uppercase">
                                Gratis
                            </span>
                        ) : (
                            <span className="px-3 py-1.5 bg-gradient-to-r from-red-600 to-pink-600 text-white text-xs font-bold rounded-full shadow-lg uppercase">
                                Berbayar
                            </span>
                        )}
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-3 right-3">
                        <span className={`inline-flex items-center gap-1 px-3 py-1.5 ${category.color} text-xs font-bold rounded-full shadow-lg`}>
                            {category.icon}
                            {category.label}
                        </span>
                    </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex flex-col flex-1">
                    {/* Program Name */}
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-red-600 transition-colors">
                        {pelatihan.judul}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                        {pelatihan.deskripsi}
                    </p>

                    {/* Instructor */}
                    <div className="flex items-center gap-2 mb-3">
                        <User className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-700 font-medium">{pelatihan.instruktur}</span>
                    </div>

                    {/* Duration & Schedule */}
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-red-600" />
                            <span className="font-semibold">{pelatihan.durasi}</span>
                        </div>
                        {pelatihan.jadwal && (
                            <div className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4 text-red-600" />
                                <span className="text-xs">{new Date(pelatihan.jadwal).toLocaleDateString('id-ID')}</span>
                            </div>
                        )}
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-200 my-3" />

                    {/* Capacity */}
                    <div className="mt-auto flex items-center justify-between text-sm">
                        <span className="text-gray-600">Kapasitas: <span className="font-bold text-gray-900">{pelatihan.kapasitas}</span> peserta</span>
                        {pelatihan.harga > 0 && (
                            <span className="font-bold text-red-600">Rp {pelatihan.harga.toLocaleString('id-ID')}</span>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
};

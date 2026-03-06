'use client';
import React, { useState } from 'react';
import { DUMMY_PELATIHAN } from '../../hooks/pelatihan/constant';
import { PelatihanCard } from './components';
import { Search, Globe, Languages, Settings, Users, BookOpen, Award, Star, GraduationCap, SearchX } from 'lucide-react';

const STATS = [
    { value: '8', label: 'Pelatihan Aktif', icon: <BookOpen className="w-8 h-8 text-blue-400" /> },
    { value: '1.8K+', label: 'Total Peserta', icon: <Users className="w-8 h-8 text-green-400" /> },
    { value: '95%', label: 'Tingkat Kelulusan', icon: <Award className="w-8 h-8 text-yellow-500" /> },
    { value: '4.8', label: 'Rating Rata-rata', icon: <Star className="w-8 h-8 text-orange-400 fill-current" /> },
];

const FILTER_TABS = [
    { key: 'semua', label: 'Semua', icon: <Globe className="w-4 h-4" /> },
    { key: 'bahasa', label: 'Bahasa', icon: <Languages className="w-4 h-4" /> },
    { key: 'teknis', label: 'Teknis', icon: <Settings className="w-4 h-4" /> },
    { key: 'budaya', label: 'Budaya', icon: <Users className="w-4 h-4" /> },
];

export const PelatihanModule = () => {
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [activeCategory, setActiveCategory] = useState<string>('semua');
    const [showFreeOnly, setShowFreeOnly] = useState<boolean>(false);

    const filteredPelatihan = DUMMY_PELATIHAN.filter((pelatihan) => {
        // Filter by search query
        const matchSearch = searchQuery === '' || 
            pelatihan.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            pelatihan.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            pelatihan.instructor.toLowerCase().includes(searchQuery.toLowerCase());
        
        // Filter by category
        const matchCategory = activeCategory === 'semua' || pelatihan.category === activeCategory;
        
        // Filter by free
        const matchFree = !showFreeOnly || pelatihan.isFree;
        
        return matchSearch && matchCategory && matchFree;
    });

    const handleResetFilters = () => {
        setSearchQuery('');
        setActiveCategory('semua');
        setShowFreeOnly(false);
    };

    return (
        <div className="min-h-screen" style={{ background: '#f5f3ee' }}>

            {/* ═══════════════════════════════════
                HERO SECTION — Pelatihan
            ═══════════════════════════════════ */}
            <div className="relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/invitation/poster-1.png)' }}>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(192,57,43,0.4) 0%, rgba(231,76,60,0.2) 40%, rgba(216,27,96,0.3) 100%)' }} />

                <div className="relative container mx-auto px-4 py-16 md:py-24 max-w-7xl">
                    <div className="max-w-3xl">
                        {/* Eyebrow Label */}
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full text-sm font-semibold border border-white/40 bg-white/10 backdrop-blur-sm text-white">
                            <GraduationCap className="w-4 h-4" /> Pelatihan Kerja Luar Negeri
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl md:text-[44px] md:leading-[54px] font-bold uppercase text-white mb-6 drop-shadow-md">
                            Tingkatkan Skill dengan <br />
                            Pelatihan Profesional
                        </h1>

                        {/* Description */}
                        <p className="text-base md:text-[22px] md:leading-[32px] text-gold-base max-w-2xl font-bold mb-12 drop-shadow-md">
                            Ikuti pelatihan intensif dari instruktur berpengalaman untuk
                            mempersiapkan diri bekerja di luar negeri.
                        </p>

                        {/* Stats pills */}
                        <div className="flex flex-wrap lg:flex-nowrap gap-4">
                            {STATS.map((stat, idx) => (
                                <div key={idx} className="flex-1 min-w-[200px] flex items-center gap-4 bg-black/20 backdrop-blur-md border border-white/20 hover:bg-black/30 transition-colors rounded-[24px] px-6 py-4 shadow-xl">
                                    <div className="text-3xl flex-shrink-0">
                                        {stat.icon}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-white font-black text-xl leading-none mb-1 shadow-sm">{stat.value}</span>
                                        <span className="text-white/80 text-[10px] sm:text-[11px] font-semibold leading-none tracking-widest uppercase">{stat.label}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ════════════════════════════════════
              SEARCH & FILTER BAR
          ════════════════════════════════════ */}
            <div className="container mx-auto px-4 pt-8 pb-2 max-w-7xl">
                {/* Search Bar + Category Filter */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                    {/* Search Bar */}
                    <div className="relative flex-1 min-w-[300px] max-w-2xl">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari pelatihan berdasarkan nama, deskripsi, atau instruktur..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-gray-200 focus:border-red-500 focus:outline-none focus:ring-4 focus:ring-red-200 transition-all text-sm font-medium"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>

                    {/* Kategori Label + Tabs */}
                    <div className="flex items-center gap-3 ml-auto">
                        <p className="text-sm font-semibold text-gray-500">Kategori:</p>
                        {FILTER_TABS.map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveCategory(tab.key)}
                                className={`flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${activeCategory === tab.key
                                    ? 'text-white shadow-md scale-[1.04]'
                                    : 'bg-white text-gray-600 border border-gray-200 hover:border-red-300 hover:text-red-600 shadow-sm'
                                    }`}
                                style={
                                    activeCategory === tab.key
                                        ? {
                                            background:
                                                'linear-gradient(135deg, #c0392b 0%, #d81b60 100%)',
                                            boxShadow: '0 4px 12px rgba(192,57,43,0.30)',
                                        }
                                        : {}
                                }
                            >
                                {tab.icon}
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Free Toggle + Result Count */}
                <div className="flex flex-wrap items-center gap-3">
                    {/* Free Toggle */}
                    <div className="flex items-center gap-2">
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={showFreeOnly}
                                onChange={(e) => setShowFreeOnly(e.target.checked)}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-red-600 peer-checked:to-pink-600"></div>
                            <span className="ms-3 text-sm font-semibold text-gray-700">Gratis Saja</span>
                        </label>
                    </div>

                    <span className="ml-auto text-sm text-gray-400 font-medium">
                        {filteredPelatihan.length} pelatihan ditemukan
                    </span>
                </div>
            </div>

            {/* ════════════════════════════════════
              PELATIHAN GRID
          ════════════════════════════════════ */}
            <div className="container mx-auto px-4 py-6 max-w-7xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredPelatihan.length === 0 ? (
                        <div className="col-span-full flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border-2 border-dashed border-gray-200">
                            <div className="mb-4">
                                <SearchX className="w-16 h-16 text-gray-400 mx-auto" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                                Pelatihan Tidak Ditemukan
                            </h3>
                            <p className="text-gray-500 max-w-xs mb-6">
                                Tidak ada pelatihan yang sesuai dengan pencarian atau filter Anda.
                            </p>
                            <button
                                onClick={handleResetFilters}
                                className="px-6 py-3 rounded-full text-white text-sm font-bold shadow-lg transition-all hover:scale-105"
                                style={{
                                    background: 'linear-gradient(135deg, #c0392b, #d81b60)',
                                }}
                            >
                                Reset Pencarian & Filter
                            </button>
                        </div>
                    ) : (
                        filteredPelatihan.map((pelatihan) => (
                            <PelatihanCard key={pelatihan.id} pelatihan={pelatihan} />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

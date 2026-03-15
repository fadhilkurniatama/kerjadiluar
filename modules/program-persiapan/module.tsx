'use client';
import React, { useState } from 'react';
import { DUMMY_PROGRAM_PERSIAPAN } from '../../hooks/program-persiapan/constant';
import { ProgramCard } from './components/ProgramCard';
import { ProgramCardSkeleton } from './components/ProgramCardSkeleton';
import { EmptyState } from './components/EmptyState';
import { BookOpen, Target, Trophy, Star, Globe, Languages, Settings, Lightbulb, RefreshCw, Plane, Search } from 'lucide-react';

const STATS = [
    { value: '6', label: 'Program Aktif', icon: <BookOpen className="w-8 h-8 text-green-400" /> },
    { value: '3', label: 'Bidang Pelatihan', icon: <Target className="w-8 h-8 text-pink-400" /> },
    { value: '10.000+', label: 'Peserta Lulus', icon: <Trophy className="w-8 h-8 text-yellow-500" /> },
    { value: '95%', label: 'Tingkat Kepuasan', icon: <Star className="w-8 h-8 text-yellow-400 fill-current" /> },
];

const FILTER_TABS = [
    { key: 'semua', label: 'Semua', icon: <Globe className="w-4 h-4" /> },
    { key: 'bahasa', label: 'Bahasa', icon: <Languages className="w-4 h-4" /> },
    { key: 'teknis', label: 'Teknis', icon: <Settings className="w-4 h-4" /> },
    { key: 'softskill', label: 'Soft Skill', icon: <Lightbulb className="w-4 h-4" /> },
];

const LEVEL_FILTERS = [
    { key: 'semua', label: 'Semua Level' },
    { key: 'Pemula', label: 'Pemula' },
    { key: 'Menengah', label: 'Menengah' },
];

export const ProgramPersiapanModule = () => {
    const [activeCategory, setActiveCategory] = useState<string>('semua');
    const [activeLevel, setActiveLevel] = useState<string>('semua');
    const [showFreeOnly, setShowFreeOnly] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [searchQuery, setSearchQuery] = useState<string>('');

    const filteredPrograms = DUMMY_PROGRAM_PERSIAPAN.filter((program) => {
        // Filter by category
        const matchCategory = activeCategory === 'semua' || program.category === activeCategory;
        
        // Filter by level
        const matchLevel = activeLevel === 'semua' || program.level === activeLevel;
        
        // Filter by free
        const matchFree = !showFreeOnly || program.isFree;
        
        // Filter by search query
        const matchSearch = searchQuery === '' || 
            program.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            program.description.toLowerCase().includes(searchQuery.toLowerCase());
        
        return matchCategory && matchLevel && matchFree && matchSearch;
    });

    const handleResetFilters = () => {
        setActiveCategory('semua');
        setActiveLevel('semua');
        setSearchQuery('');
        setShowFreeOnly(false);
    };

    return (
        <div className="min-h-screen" style={{ background: '#f5f3ee' }}>

            {/* ═══════════════════════════════════
                HERO SECTION — Program Persiapan
            ═══════════════════════════════════ */}
            <div className="relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url(/images/kerjadiluar/landingPage/career/career-background.png)' }}>
                {/* Subtle Gradient Overlay for text readability only */}
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(192,57,43,0.3) 0%, rgba(231,76,60,0.1) 40%, rgba(216,27,96,0.2) 100%)' }} />

                <div className="relative container mx-auto px-4 py-16 md:py-24 max-w-7xl">
                    <div className="max-w-3xl">
                        {/* Eyebrow Label */}
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full text-sm font-semibold border border-white/40 bg-white/10 backdrop-blur-sm text-white">
                            <Plane className="w-4 h-4" /> Program Persiapan Kerja Luar Negeri
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl md:text-[44px] md:leading-[54px] font-bold uppercase text-white mb-6 drop-shadow-md">
                            Siapkan Dirimu untuk <br />
                            Karir Global <Globe className="w-10 h-10 md:w-12 md:h-12 inline-block -translate-y-1" />
                        </h1>

                        {/* Description */}
                        <p className="text-base md:text-[22px] md:leading-[32px] text-gold-base max-w-2xl font-bold mb-12 drop-shadow-md">
                            Kuasai bahasa, teknologi, dan soft skill yang dibutuhkan
                            untuk bersaing di pasar kerja Jepang, Korea, dan
                            mancanegara.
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
              FILTER + PROGRAM COUNT BAR
          ════════════════════════════════════ */}
            <div className="container mx-auto px-4 pt-8 pb-2 max-w-7xl">
                {/* Search Bar + Category Filter */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                    {/* Search Bar */}
                    <div className="relative flex-1 min-w-[250px] max-w-md">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="w-5 h-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Cari program..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-white border-2 border-gray-200 rounded-full text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-red-200 focus:border-red-500 transition-all shadow-sm"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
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

                {/* Level Filter + Free Toggle */}
                <div className="flex flex-wrap items-center gap-3">
                    <p className="text-sm font-semibold text-gray-500 mr-1">Level:</p>

                    {LEVEL_FILTERS.map((level) => (
                        <button
                            key={level.key}
                            onClick={() => setActiveLevel(level.key)}
                            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${activeLevel === level.key
                                ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white shadow-md'
                                : 'bg-white text-gray-600 border border-gray-200 hover:border-red-300 hover:text-red-600 shadow-sm'
                                }`}
                        >
                            {level.label}
                        </button>
                    ))}

                    {/* Free Toggle */}
                    <div className="ml-4 flex items-center gap-2">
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
                        {filteredPrograms.length} program ditemukan
                    </span>
                </div>
            </div>

            {/* ════════════════════════════════════
              PROGRAM GRID
          ════════════════════════════════════ */}
            <div className="container mx-auto px-4 py-6 max-w-7xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {/* Loading State */}
                    {isLoading && (
                        <>
                            {Array.from({ length: 8 }).map((_, index) => (
                                <ProgramCardSkeleton key={index} />
                            ))}
                        </>
                    )}

                    {/* Program Cards */}
                    {!isLoading && filteredPrograms.map((program, index) => (
                        <ProgramCard key={program.id} program={program} index={index} />
                    ))}

                    {/* Empty State */}
                    {!isLoading && filteredPrograms.length === 0 && (
                        <EmptyState onReset={handleResetFilters} />
                    )}
                </div>
            </div>
        </div>
    );
};

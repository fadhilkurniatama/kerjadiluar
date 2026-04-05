import Link from 'next/link';
import React from 'react';
import { Clock, BookOpen, Languages, Settings, Lightbulb } from 'lucide-react';
import { TProgramPersiapanItem } from '../../../hooks/program-persiapan/type';

export interface ProgramCardProps {
    program: TProgramPersiapanItem;
    index?: number;
}

// Gradient backgrounds for each category as fallback
const categoryGradients: Record<string, string> = {
    bahasa: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    teknis: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    softskill: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
};

// Category icons
const categoryIcons: Record<string, { icon: React.ReactNode; label: string }> = {
    bahasa: { icon: <Languages className="w-3 h-3" />, label: 'Bahasa' },
    teknis: { icon: <Settings className="w-3 h-3" />, label: 'Teknis' },
    softskill: { icon: <Lightbulb className="w-3 h-3" />, label: 'Soft Skill' },
};

export const ProgramCard: React.FC<ProgramCardProps> = ({ program, index = 0 }) => {
    const defaultThumbnail = '/images/kerjadiluar/landingPage/career/career-background.png';
    const thumbnail = program.thumbnail || defaultThumbnail;
    const gradientBg = categoryGradients[program.category] || categoryGradients['bahasa'];
    const categoryInfo = categoryIcons[program.category] || categoryIcons['bahasa'];

    return (
        <Link href={`/program-persiapan/${program.id}`} className="block h-full group">
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
                
                {/* Thumbnail with overlay badges */}
                <div className="relative aspect-video overflow-hidden" style={{ background: gradientBg }}>
                    <img 
                        src={thumbnail} 
                        alt={program.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                            // Hide image on error and show gradient background
                            e.currentTarget.style.display = 'none';
                        }}
                    />
                    
                    {/* Gradient overlay for better badge visibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    {/* Badge Overlay - Free/Paid */}
                    <div className="absolute top-3 left-3">
                        {program.isFree ? (
                            <span className="px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold rounded-full shadow-lg uppercase">
                                Gratis
                            </span>
                        ) : (
                            <span className="px-3 py-1.5 bg-gradient-to-r from-red-600 to-pink-600 text-white text-xs font-bold rounded-full shadow-lg uppercase">
                                Berbayar
                            </span>
                        )}
                    </div>
                    
                    {/* Level Badge */}
                    <div className="absolute top-3 right-3">
                        <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold rounded-full shadow-lg">
                            {program.level}
                        </span>
                    </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex flex-col flex-1">
                    {/* Category */}
                    <div className="mb-2">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-red-600">
                            {categoryInfo.icon}
                            {categoryInfo.label}
                        </span>
                    </div>

                    {/* Program Name */}
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-red-600 transition-colors">
                        {program.name}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-600 line-clamp-2 mb-4 flex-1">
                        {program.description}
                    </p>

                    {/* Divider */}
                    <div className="border-t border-gray-200 my-3" />

                    {/* Footer - Duration & Module Count */}
                    <div className="flex items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-red-600" />
                            <span className="font-semibold">{program.duration}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <BookOpen className="w-4 h-4 text-red-600" />
                            <span className="font-semibold">{program.moduleCount} Modul</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

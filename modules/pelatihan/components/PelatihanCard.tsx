import Link from 'next/link';
import React from 'react';
import { Clock, Calendar, User, Languages, Settings, Users as UsersIcon, Flame } from 'lucide-react';
import { Pelatihan } from '../../../hooks/pelatihan/constant';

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
    const category = categoryInfo[pelatihan.category] || categoryInfo['bahasa'];
    
    // Calculate enrollment percentage
    const enrollmentPercentage = (pelatihan.enrolled / pelatihan.capacity) * 100;
    const isAlmostFull = enrollmentPercentage >= 90;
    
    // Progress bar color based on enrollment
    const getProgressColor = () => {
        if (enrollmentPercentage >= 90) return 'bg-red-500';
        if (enrollmentPercentage >= 70) return 'bg-orange-500';
        return 'bg-green-500';
    };

    return (
        <Link href={`/pelatihan/${pelatihan.id}`} className="block h-full group">
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
                
                {/* Thumbnail with overlay badges */}
                <div className="relative aspect-video overflow-hidden">
                    <img 
                        src={thumbnail} 
                        alt={pelatihan.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                        }}
                    />
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    {/* Badge Overlay - Free/Paid */}
                    <div className="absolute top-3 left-3">
                        {pelatihan.isFree ? (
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

                    {/* Almost Full Badge */}
                    {isAlmostFull && (
                        <div className="absolute bottom-3 left-3">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-600 text-white text-xs font-bold rounded-full shadow-lg animate-pulse">
                                <Flame className="w-3.5 h-3.5" />
                                Hampir Penuh
                            </span>
                        </div>
                    )}
                </div>

                {/* Card Content */}
                <div className="p-5 flex flex-col flex-1">
                    {/* Program Name */}
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-red-600 transition-colors">
                        {pelatihan.name}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                        {pelatihan.description}
                    </p>

                    {/* Instructor */}
                    <div className="flex items-center gap-2 mb-3">
                        <User className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-700 font-medium">{pelatihan.instructor}</span>
                    </div>

                    {/* Duration & Schedule */}
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-red-600" />
                            <span className="font-semibold">{pelatihan.duration}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4 text-red-600" />
                            <span className="text-xs">{pelatihan.schedule}</span>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-200 my-3" />

                    {/* Enrollment Progress */}
                    <div className="mt-auto">
                        {/* Progress Bar */}
                        <div className="mb-2">
                            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                <div 
                                    className={`h-full ${getProgressColor()} transition-all duration-500 rounded-full`}
                                    style={{ width: `${enrollmentPercentage}%` }}
                                />
                            </div>
                        </div>

                        {/* Enrollment Text */}
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">
                                <span className="font-bold text-gray-900">{pelatihan.enrolled}</span>/{pelatihan.capacity} peserta
                            </span>
                            <span className={`font-bold ${isAlmostFull ? 'text-red-600' : 'text-green-600'}`}>
                                {Math.round(enrollmentPercentage)}%
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

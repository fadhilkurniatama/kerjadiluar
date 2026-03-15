import React from 'react';
import { Search, Filter, Lightbulb } from 'lucide-react';

interface EmptyStateProps {
    onReset: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onReset }) => {
    return (
        <div className="col-span-full flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border-2 border-dashed border-gray-200">
            {/* Icon */}
            <div className="relative mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-red-100 to-pink-100 rounded-full flex items-center justify-center">
                    <Search className="w-12 h-12 text-red-600" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-10 h-10 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                    <Filter className="w-5 h-5 text-white" />
                </div>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Pelatihan Tidak Ditemukan
            </h3>

            {/* Description */}
            <p className="text-gray-500 max-w-md mb-8 leading-relaxed">
                Tidak ada pelatihan yang sesuai dengan pencarian atau filter Anda. 
                Coba ubah kata kunci pencarian, kategori, atau filter gratis untuk melihat pelatihan lainnya.
            </p>

            {/* Reset Button */}
            <button
                onClick={onReset}
                className="px-8 py-3 rounded-full text-white text-sm font-bold shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95 flex items-center gap-2"
                style={{
                    background: 'linear-gradient(135deg, #c0392b, #d81b60)',
                }}
            >
                <Filter className="w-4 h-4" />
                Reset Pencarian & Filter
            </button>

            {/* Additional Info */}
            <div className="mt-8 flex items-center gap-2 text-sm text-gray-400">
                <Lightbulb className="w-4 h-4 text-yellow-500" />
                <span>Tip: Gunakan filter "Semua" untuk melihat semua pelatihan</span>
            </div>
        </div>
    );
};

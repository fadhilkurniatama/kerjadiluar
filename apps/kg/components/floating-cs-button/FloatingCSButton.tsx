'use client';

import { FC, useState } from 'react';
import { MessageCircle, X, Phone, Bot } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const FloatingCSButton: FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();

    const handleOpenChat = () => {
        router.push('/bantuan-darurat');
    };

    const handleWhatsApp = () => {
        const message = encodeURIComponent(
            'Halo, saya ingin bertanya tentang layanan KerjaDiluar'
        );
        window.open(`https://wa.me/6281744817180?text=${message}`, '_blank');
    };

    const handleCall = () => {
        window.location.href = 'tel:+6281744817180';
    };

    return (
        <>
            {/* Floating Button */}
            <div className="fixed bottom-6 right-6 z-50">
                {/* Quick Actions Menu */}
                {isOpen && (
                    <div className="absolute bottom-20 right-0 bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 w-64 mb-2 animate-in slide-in-from-bottom-5">
                        <div className="space-y-2">
                            {/* AI Chat Option */}
                            <button
                                onClick={handleOpenChat}
                                className="w-full flex items-center gap-3 p-3 bg-gradient-to-r from-red-50 to-pink-50 hover:from-red-100 hover:to-pink-100 border border-red-200 rounded-xl transition-all group"
                            >
                                <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center">
                                    <Bot className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1 text-left">
                                    <div className="text-sm font-bold text-gray-900">AI Assistant</div>
                                    <div className="text-xs text-gray-600">Chat dengan AI</div>
                                </div>
                            </button>

                            {/* WhatsApp Option */}
                            <button
                                onClick={handleWhatsApp}
                                className="w-full flex items-center gap-3 p-3 bg-green-50 hover:bg-green-100 border border-green-200 rounded-xl transition-all group"
                            >
                                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                                    <MessageCircle className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1 text-left">
                                    <div className="text-sm font-bold text-gray-900">WhatsApp</div>
                                    <div className="text-xs text-gray-600">Chat langsung</div>
                                </div>
                            </button>

                            {/* Phone Option */}
                            <button
                                onClick={handleCall}
                                className="w-full flex items-center gap-3 p-3 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl transition-all group"
                            >
                                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                                    <Phone className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1 text-left">
                                    <div className="text-sm font-bold text-gray-900">Telepon</div>
                                    <div className="text-xs text-gray-600">+62 817-4481-7180</div>
                                </div>
                            </button>
                        </div>

                        {/* Close hint */}
                        <div className="mt-3 pt-3 border-t border-gray-200 text-center">
                            <p className="text-xs text-gray-500">Klik tombol lagi untuk menutup</p>
                        </div>
                    </div>
                )}

                {/* Main Floating Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 ${
                        isOpen
                            ? 'bg-gray-700 hover:bg-gray-800 rotate-90'
                            : 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 hover:scale-110'
                    }`}
                >
                    {isOpen ? (
                        <X className="w-6 h-6 text-white" />
                    ) : (
                        <MessageCircle className="w-6 h-6 text-white animate-pulse" />
                    )}
                </button>

                {/* Notification Badge */}
                {!isOpen && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                        <span className="text-xs text-white font-bold">!</span>
                    </div>
                )}
            </div>
        </>
    );
};

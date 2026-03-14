import React from 'react';
import { MessageCircle, Phone, Mail } from 'lucide-react';

export const CTAKonsultasi: React.FC = () => {
    const handleWhatsAppClick = () => {
        // WhatsApp link with pre-filled message
        const phoneNumber = '6281744817180';
        const message = encodeURIComponent('Halo, saya ingin konsultasi mengenai pembiayaan program KerjaDiluar.');
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    };

    return (
        <div className="bg-gradient-to-br from-red-500 via-pink-500 to-red-600 rounded-2xl p-8 md:p-10 text-white shadow-2xl relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24" />
            
            <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    {/* Icon */}
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                        <MessageCircle className="w-8 h-8 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                        <h3 className="text-2xl md:text-3xl font-black mb-2">
                            Butuh Bantuan Soal Pembiayaan?
                        </h3>
                        <p className="text-white/90 text-lg mb-4">
                            Tim kami siap membantu Anda memilih skema pembiayaan yang paling sesuai dengan kebutuhan dan kondisi finansial Anda.
                        </p>
                        <div className="flex flex-wrap gap-3 text-sm">
                            <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4" />
                                <span>Konsultasi Gratis</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4" />
                                <span>Respon Cepat</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MessageCircle className="w-4 h-4" />
                                <span>24/7 Support</span>
                            </div>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <button
                        onClick={handleWhatsAppClick}
                        className="px-8 py-4 bg-white text-red-600 rounded-xl font-bold hover:bg-gray-100 hover:scale-105 transition-all shadow-xl flex items-center gap-2 whitespace-nowrap"
                    >
                        <MessageCircle className="w-5 h-5" />
                        Konsultasi Gratis
                    </button>
                </div>
            </div>
        </div>
    );
};

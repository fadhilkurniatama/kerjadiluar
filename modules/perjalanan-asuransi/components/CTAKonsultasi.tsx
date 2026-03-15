'use client';

import { FC, ReactElement } from 'react';
import { MessageCircle, Phone, Mail, Shield } from 'lucide-react';
import Image from 'next/image';

export const CTAKonsultasi: FC = (): ReactElement => {
  const handleWhatsApp = () => {
    // WhatsApp number format: remove + and spaces
    const phoneNumber = '6281890040002';
    const message = encodeURIComponent(
      'Halo, saya ingin konsultasi mengenai paket perjalanan dan asuransi.'
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-2xl">
      {/* Background Image - Full Cover */}
      <Image
        width={1920}
        height={1080}
        src="/images/background-japan.png"
        alt="cta-background"
        className="absolute z-0 left-0 top-0 w-full h-full object-cover object-center"
      />
      {/* Overlay to hide watermark at bottom right */}
      <div className="absolute bottom-0 right-0 w-64 h-24 bg-gradient-to-l from-[#4a1f2e] via-[#4a1f2e]/80 to-transparent z-[2]" />

      <div className="relative z-10 p-8 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-4">
              <MessageCircle className="w-4 h-4 text-gold-base" />
              <span className="text-white text-sm font-semibold">
                Konsultasi Gratis
              </span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Butuh Bantuan Mengatur Perjalanan?
            </h2>
            <p className="text-lg text-white/90 mb-6 leading-relaxed">
              Tim ahli kami siap membantu Anda memilih paket perjalanan dan
              asuransi yang tepat sesuai kebutuhan. Konsultasi gratis tanpa
              komitmen!
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-white/90">
                <Phone className="w-5 h-5 text-gold-base" />
                <span className="font-medium">+62 818 9004 002</span>
              </div>
              <div className="flex items-center gap-3 text-white/90">
                <Mail className="w-5 h-5 text-gold-base" />
                <span className="font-medium">kerjadiluar@gmail.com</span>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={handleWhatsApp}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#C33149] font-bold rounded-xl hover:bg-neutral-50 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95"
            >
              <MessageCircle className="w-5 h-5" />
              Konsultasi via WhatsApp
            </button>
          </div>

          {/* Right Illustration */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-sm">
              {/* Decorative Elements */}
              <div className="absolute inset-0 bg-white/10 blur-3xl rounded-full" />

              {/* Icon Grid */}
              <div className="relative grid grid-cols-2 gap-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30 hover:scale-105 transition-transform">
                  <Shield className="w-12 h-12 text-white mb-3" />
                  <p className="text-white font-semibold text-sm">
                    Asuransi Terpercaya
                  </p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30 hover:scale-105 transition-transform mt-8">
                  <MessageCircle className="w-12 h-12 text-white mb-3" />
                  <p className="text-white font-semibold text-sm">
                    Konsultasi 24/7
                  </p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30 hover:scale-105 transition-transform -mt-4">
                  <Phone className="w-12 h-12 text-white mb-3" />
                  <p className="text-white font-semibold text-sm">
                    Respon Cepat
                  </p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30 hover:scale-105 transition-transform mt-4">
                  <Mail className="w-12 h-12 text-white mb-3" />
                  <p className="text-white font-semibold text-sm">
                    Support Email
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

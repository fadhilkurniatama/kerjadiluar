'use client';

import { FC } from 'react';
import { Phone, Users, Clock, Globe, AlertTriangle, MessageCircle, Ambulance, Scale, HardHat, FileX, ShieldAlert } from 'lucide-react';
import { DUMMY_EMERGENCY_CONTACTS, EMERGENCY_STATS, EmergencyContact } from '../../hooks/bantuan-darurat/constant';

// Emergency Contact Card Component (All-in-One)
const EmergencyContactCard: FC<{ contact: EmergencyContact }> = ({ contact }) => {
    const getIcon = (iconName: string) => {
        const iconMap: { [key: string]: any } = {
            'ambulance': Ambulance,
            'scale': Scale,
            'hard-hat': HardHat,
            'file-x': FileX,
            'shield-alert': ShieldAlert,
        };
        const IconComponent = iconMap[iconName] || Phone;
        return <IconComponent className="w-8 h-8" />;
    };

    const getUrgencyColor = (level: string) => {
        const colorMap: { [key: string]: string } = {
            'critical': 'from-red-600 to-red-700',
            'high': 'from-orange-600 to-orange-700',
            'medium': 'from-yellow-600 to-yellow-700',
        };
        return colorMap[level] || 'from-gray-600 to-gray-700';
    };

    const handleCall = () => {
        window.location.href = `tel:${contact.phoneNumber}`;
    };

    const handleWhatsApp = () => {
        const message = encodeURIComponent(
            `Halo, saya memerlukan bantuan darurat terkait ${contact.type}`
        );
        window.open(
            `https://wa.me/${contact.whatsappNumber}?text=${message}`,
            '_blank'
        );
    };

    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border-2 border-gray-100">
            {/* Header dengan Icon */}
            <div className={`bg-gradient-to-r ${getUrgencyColor(contact.urgencyLevel)} p-6 text-white relative`}>
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                            {getIcon(contact.icon)}
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-1">{contact.type}</h3>
                            {contact.is24Hours && (
                                <span className="inline-block bg-white/30 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                                    24/7 Available
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-6">
                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                    {contact.description}
                </p>

                {/* Operating Hours */}
                <div className="flex items-center gap-2 mb-6 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{contact.operatingHours}</span>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                    {/* Call Button */}
                    <button
                        onClick={handleCall}
                        className="w-full flex items-center justify-center gap-3 bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors font-semibold"
                    >
                        <Phone className="w-5 h-5" />
                        <span>Hubungi: {contact.phoneNumber}</span>
                    </button>

                    {/* WhatsApp Button */}
                    <button
                        onClick={handleWhatsApp}
                        className="w-full flex items-center justify-center gap-3 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors font-semibold"
                    >
                        <MessageCircle className="w-5 h-5" />
                        <span>Chat WhatsApp</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export const BantuanDaruratModule: FC = () => {
    const getStatIcon = (iconName: string) => {
        const iconMap: { [key: string]: any } = {
            'phone': Phone,
            'users': Users,
            'clock': Clock,
            'globe': Globe,
        };
        const IconComponent = iconMap[iconName] || Phone;
        return <IconComponent className="w-6 h-6" />;
    };

    return (
        <div className="min-h-screen bg-[#f5f3ee]">
            {/* ═══════════════════════════════════
                HERO SECTION — Bantuan Darurat
            ═══════════════════════════════════ */}
            <div 
                className="relative overflow-hidden bg-cover bg-center" 
                style={{ 
                    backgroundImage: 'url(/images/kerjadiluar/landingPage/career/career-background.png)' 
                }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-red-900/90 via-red-800/85 to-red-900/90" />

                {/* Content */}
                <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-14 lg:px-16 py-20 md:py-28">
                    <div className="text-center max-w-4xl mx-auto">
                        {/* Eyebrow Label */}
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full text-sm font-semibold border border-white/40 bg-white/10 backdrop-blur-sm text-white">
                            <AlertTriangle className="w-4 h-4" /> 
                            Layanan Bantuan Darurat 24/7
                        </div>

                        {/* Title */}
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 uppercase tracking-tight">
                            Bantuan Darurat
                        </h1>

                        {/* Description */}
                        <p className="text-base md:text-[22px] md:leading-[32px] text-amber-300 max-w-2xl mx-auto font-bold mb-12 drop-shadow-md">
                            Kami siap membantu Anda dalam situasi darurat. Hubungi kami kapan saja, di mana saja.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                            {EMERGENCY_STATS.map((stat, index) => (
                                <div 
                                    key={index}
                                    className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
                                >
                                    <div className="flex justify-center mb-3">
                                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white">
                                            {getStatIcon(stat.icon)}
                                        </div>
                                    </div>
                                    <div className="text-3xl font-bold text-white mb-1">
                                        {stat.value}
                                    </div>
                                    <div className="text-sm text-white/80">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ═══════════════════════════════════
                EMERGENCY CONTACT CARDS
            ═══════════════════════════════════ */}
            <div className="max-w-[1440px] mx-auto px-6 md:px-14 lg:px-16 py-16">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Kontak Darurat
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Pilih jenis bantuan yang Anda butuhkan dan hubungi kami segera. 
                        Tim kami siap membantu Anda 24/7.
                    </p>
                </div>

                {/* Emergency Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {DUMMY_EMERGENCY_CONTACTS.map((contact) => (
                        <EmergencyContactCard key={contact.id} contact={contact} />
                    ))}
                </div>

                {/* Important Notice */}
                <div className="mt-16 bg-gradient-to-r from-amber-50 to-amber-100 border-l-4 border-amber-500 rounded-lg p-6">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                            <AlertTriangle className="w-6 h-6 text-amber-600" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                Penting untuk Diketahui
                            </h3>
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-600 font-bold">•</span>
                                    <span>Dalam situasi darurat yang mengancam jiwa, segera hubungi nomor darurat lokal (119 untuk medis, 110 untuk polisi di Jepang)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-600 font-bold">•</span>
                                    <span>Simpan nomor kontak darurat ini di ponsel Anda untuk akses cepat</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-600 font-bold">•</span>
                                    <span>Jika berada di luar jam operasional, gunakan WhatsApp untuk mengirim pesan darurat</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-600 font-bold">•</span>
                                    <span>Untuk bantuan non-darurat, silakan hubungi layanan konsultasi reguler kami</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

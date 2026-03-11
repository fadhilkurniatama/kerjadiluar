'use client';

import { FC } from 'react';
import { Phone, MessageCircle, Ambulance, Scale, HardHat, FileX, ShieldAlert, Clock } from 'lucide-react';
import { EmergencyContact } from '../../../hooks/bantuan-darurat/constant';

interface EmergencyContactCardProps {
    contact: EmergencyContact;
}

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

export const EmergencyContactCard: FC<EmergencyContactCardProps> = ({ contact }) => {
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

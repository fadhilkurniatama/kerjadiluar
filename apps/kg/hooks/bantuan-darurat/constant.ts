export interface EmergencyContact {
    id: string;
    type: string;
    icon: string;
    description: string;
    csName: string;
    csAvatar: string;
    phoneNumber: string;
    whatsappNumber: string;
    operatingHours: string;
    is24Hours: boolean;
    urgencyLevel: 'critical' | 'high' | 'medium';
    specialization: string;
}

export const DUMMY_EMERGENCY_CONTACTS: EmergencyContact[] = [
    {
        id: 'darurat-medis',
        type: 'Darurat Medis',
        icon: 'ambulance',
        description: 'Hubungi segera jika mengalami kecelakaan, sakit parah, atau kondisi medis yang mengancam jiwa.',
        csName: 'Dr. Yuki Tanaka',
        csAvatar: '/images/kerjadiluar/cs/cs-medical.jpg',
        phoneNumber: '+81-119',
        whatsappNumber: '6281744817180',
        operatingHours: '24 Jam',
        is24Hours: true,
        urgencyLevel: 'critical',
        specialization: 'Medical Emergency Specialist',
    },
    {
        id: 'masalah-hukum',
        type: 'Masalah Hukum',
        icon: 'scale',
        description: 'Hubungi jika menghadapi masalah hukum, ditahan polisi, atau memerlukan bantuan hukum darurat.',
        csName: 'Hiroshi Yamamoto',
        csAvatar: '/images/kerjadiluar/cs/cs-legal.jpg',
        phoneNumber: '+81-3-3580-3311',
        whatsappNumber: '6281744817180',
        operatingHours: 'Senin - Jumat, 09:00 - 17:00',
        is24Hours: false,
        urgencyLevel: 'high',
        specialization: 'Legal Advisor',
    },
    {
        id: 'kecelakaan-kerja',
        type: 'Kecelakaan Kerja',
        icon: 'hard-hat',
        description: 'Hubungi jika mengalami kecelakaan di tempat kerja atau cedera saat bekerja.',
        csName: 'Kenji Sato',
        csAvatar: '/images/kerjadiluar/cs/cs-safety.jpg',
        phoneNumber: '+81-3-5253-1111',
        whatsappNumber: '6281744817180',
        operatingHours: '24 Jam',
        is24Hours: true,
        urgencyLevel: 'critical',
        specialization: 'Workplace Safety Officer',
    },
    {
        id: 'kehilangan-dokumen',
        type: 'Kehilangan Dokumen',
        icon: 'file-x',
        description: 'Hubungi jika kehilangan paspor, visa, kartu identitas, atau dokumen penting lainnya.',
        csName: 'Sakura Nakamura',
        csAvatar: '/images/kerjadiluar/cs/cs-document.jpg',
        phoneNumber: '+81-3-3441-4111',
        whatsappNumber: '6281744817180',
        operatingHours: 'Senin - Jumat, 09:00 - 17:00',
        is24Hours: false,
        urgencyLevel: 'medium',
        specialization: 'Document Specialist',
    },
    {
        id: 'kekerasan-eksploitasi',
        type: 'Kekerasan & Eksploitasi',
        icon: 'shield-alert',
        description: 'Hubungi segera jika mengalami kekerasan fisik, pelecehan, eksploitasi, atau ancaman keselamatan.',
        csName: 'Aiko Suzuki',
        csAvatar: '/images/kerjadiluar/cs/cs-protection.jpg',
        phoneNumber: '+81-110',
        whatsappNumber: '6281744817180',
        operatingHours: '24 Jam',
        is24Hours: true,
        urgencyLevel: 'critical',
        specialization: 'Protection & Safety Counselor',
    },
];

export const EMERGENCY_STATS = [
    {
        icon: 'phone',
        value: '24/7',
        label: 'Layanan Darurat',
    },
    {
        icon: 'users',
        value: '500+',
        label: 'Kasus Terbantu',
    },
    {
        icon: 'clock',
        value: '<15 Min',
        label: 'Waktu Respons',
    },
    {
        icon: 'globe',
        value: '5 Negara',
        label: 'Jangkauan',
    },
];

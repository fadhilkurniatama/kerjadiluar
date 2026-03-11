export interface EmergencyContact {
    id: string;
    type: string;
    icon: string;
    description: string;
    phoneNumber: string;
    whatsappNumber: string;
    operatingHours: string;
    is24Hours: boolean;
    urgencyLevel: 'critical' | 'high' | 'medium';
}

export const DUMMY_EMERGENCY_CONTACTS: EmergencyContact[] = [
    {
        id: 'darurat-medis',
        type: 'Darurat Medis',
        icon: 'ambulance',
        description: 'Hubungi segera jika mengalami kecelakaan, sakit parah, atau kondisi medis yang mengancam jiwa.',
        phoneNumber: '+81-119',
        whatsappNumber: '6281744817180',
        operatingHours: '24 Jam',
        is24Hours: true,
        urgencyLevel: 'critical',
    },
    {
        id: 'masalah-hukum',
        type: 'Masalah Hukum',
        icon: 'scale',
        description: 'Hubungi jika menghadapi masalah hukum, ditahan polisi, atau memerlukan bantuan hukum darurat.',
        phoneNumber: '+81-3-3580-3311',
        whatsappNumber: '6281744817180',
        operatingHours: 'Senin - Jumat, 09:00 - 17:00',
        is24Hours: false,
        urgencyLevel: 'high',
    },
    {
        id: 'kecelakaan-kerja',
        type: 'Kecelakaan Kerja',
        icon: 'hard-hat',
        description: 'Hubungi jika mengalami kecelakaan di tempat kerja atau cedera saat bekerja.',
        phoneNumber: '+81-3-5253-1111',
        whatsappNumber: '6281744817180',
        operatingHours: '24 Jam',
        is24Hours: true,
        urgencyLevel: 'critical',
    },
    {
        id: 'kehilangan-dokumen',
        type: 'Kehilangan Dokumen',
        icon: 'file-x',
        description: 'Hubungi jika kehilangan paspor, visa, kartu identitas, atau dokumen penting lainnya.',
        phoneNumber: '+81-3-3441-4111',
        whatsappNumber: '6281744817180',
        operatingHours: 'Senin - Jumat, 09:00 - 17:00',
        is24Hours: false,
        urgencyLevel: 'medium',
    },
    {
        id: 'kekerasan-eksploitasi',
        type: 'Kekerasan & Eksploitasi',
        icon: 'shield-alert',
        description: 'Hubungi segera jika mengalami kekerasan fisik, pelecehan, eksploitasi, atau ancaman keselamatan.',
        phoneNumber: '+81-110',
        whatsappNumber: '6281744817180',
        operatingHours: '24 Jam',
        is24Hours: true,
        urgencyLevel: 'critical',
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

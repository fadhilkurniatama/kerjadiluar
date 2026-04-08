import { TEmergencyContact, TEmergencyReport } from './type';

export const MOCK_EMERGENCY_CONTACTS: TEmergencyContact[] = [
  {
    id: 'ec1',
    type: 'medis',
    name: 'RS Tokyo Medical Center',
    phone: '+81-3-1234-5678',
    whatsapp: '+81-90-1234-5678',
    is24h: true,
    country: 'jp',
    description:
      'Rumah sakit dengan layanan bahasa Indonesia. Melayani emergency 24 jam.',
    status: 'active',
  },
  {
    id: 'ec2',
    type: 'hukum',
    name: 'Legal Aid Indonesia Tokyo',
    phone: '+81-3-2345-6789',
    whatsapp: '+81-80-2345-6789',
    is24h: false,
    country: 'jp',
    description:
      'Bantuan hukum untuk WNI di Jepang. Jam kerja: 09:00-17:00 JST.',
    status: 'active',
  },
  {
    id: 'ec3',
    type: 'kecelakaan',
    name: 'Emergency Response Japan',
    phone: '119',
    whatsapp: '+81-90-3456-7890',
    is24h: true,
    country: 'jp',
    description:
      'Layanan darurat kecelakaan kerja dan lalu lintas. Hubungi 119 untuk ambulans.',
    status: 'active',
  },
  {
    id: 'ec4',
    type: 'medis',
    name: 'Seoul National Hospital',
    phone: '+82-2-1234-5678',
    whatsapp: '+82-10-1234-5678',
    is24h: true,
    country: 'kr',
    description:
      'Rumah sakit nasional Seoul dengan interpreter bahasa Indonesia.',
    status: 'active',
  },
  {
    id: 'ec5',
    type: 'hukum',
    name: 'Korean Legal Support',
    phone: '+82-2-2345-6789',
    whatsapp: '+82-10-2345-6789',
    is24h: false,
    country: 'kr',
    description:
      'Konsultasi hukum untuk pekerja asing di Korea. Jam kerja: 09:00-18:00 KST.',
    status: 'active',
  },
  {
    id: 'ec6',
    type: 'kehilangan-dokumen',
    name: 'KBRI Tokyo',
    phone: '+81-3-3441-4201',
    whatsapp: '+81-90-4567-8901',
    is24h: false,
    country: 'jp',
    description: 'Kedutaan Besar RI Tokyo untuk penggantian dokumen hilang.',
    status: 'active',
  },
  {
    id: 'ec7',
    type: 'kehilangan-dokumen',
    name: 'KBRI Seoul',
    phone: '+82-2-783-5675',
    whatsapp: '+82-10-5678-9012',
    is24h: false,
    country: 'kr',
    description: 'Kedutaan Besar RI Seoul untuk layanan dokumen kependudukan.',
    status: 'active',
  },
  {
    id: 'ec8',
    type: 'kekerasan',
    name: 'Women Safety Hotline Japan',
    phone: '+81-3-5467-1721',
    whatsapp: '+81-90-6789-0123',
    is24h: true,
    country: 'jp',
    description:
      'Hotline khusus untuk korban kekerasan domestik dan pelecehan.',
    status: 'active',
  },
  {
    id: 'ec9',
    type: 'kekerasan',
    name: 'Korea Violence Prevention',
    phone: '+82-2-1366',
    whatsapp: '+82-10-7890-1234',
    is24h: true,
    country: 'kr',
    description: 'Pusat pencegahan kekerasan dan perlindungan korban di Korea.',
    status: 'active',
  },
  {
    id: 'ec10',
    type: 'kecelakaan',
    name: 'Korea Emergency Services',
    phone: '119',
    whatsapp: '+82-10-8901-2345',
    is24h: true,
    country: 'kr',
    description: 'Layanan darurat Korea untuk kecelakaan dan emergency medis.',
    status: 'active',
  },
];

export const MOCK_EMERGENCY_REPORTS: TEmergencyReport[] = [
  {
    id: 'er1',
    participantId: 'p1',
    participantName: 'Ahmad Rizki',
    type: 'medis',
    description:
      'Mengalami kecelakaan kerja di pabrik. Jari tangan terluka parah dan perlu penanganan medis segera. Sudah dibawa ke rumah sakit terdekat.',
    status: 'resolved',
    reportedAt: '2024-03-15T08:30:00Z',
    handledBy: 'Admin Yuki',
    handlingNotes:
      'Sudah dikoordinasikan dengan RS Tokyo Medical Center. Pasien sudah mendapat perawatan dan kondisi stabil.',
    resolvedAt: '2024-03-15T14:20:00Z',
  },
  {
    id: 'er2',
    participantId: 'p2',
    participantName: 'Siti Nurhaliza',
    type: 'kehilangan-dokumen',
    description:
      'Passport dan residence card hilang saat perjalanan ke Osaka. Perlu bantuan untuk pengurusan dokumen pengganti.',
    status: 'in-progress',
    reportedAt: '2024-03-18T10:15:00Z',
    handledBy: 'Admin Tanaka',
    handlingNotes:
      'Sudah menghubungi KBRI Tokyo. Proses pengurusan surat perjalanan sementara sedang berlangsung.',
  },
  {
    id: 'er3',
    participantId: 'p3',
    participantName: 'Budi Santoso',
    type: 'hukum',
    description:
      'Mengalami masalah dengan perusahaan terkait gaji yang tidak dibayar selama 2 bulan. Butuh bantuan konsultasi hukum.',
    status: 'reported',
    reportedAt: '2024-03-20T14:45:00Z',
  },
  {
    id: 'er4',
    participantId: 'p4',
    participantName: 'Dewi Lestari',
    type: 'kekerasan',
    description:
      'Mengalami pelecehan dari supervisor di tempat kerja. Merasa tidak aman dan butuh perlindungan.',
    status: 'in-progress',
    reportedAt: '2024-03-19T16:20:00Z',
    handledBy: 'Admin Sato',
    handlingNotes:
      'Sudah menghubungi Women Safety Hotline. Korban sudah dipindahkan ke tempat aman sementara.',
  },
  {
    id: 'er5',
    participantId: 'p5',
    participantName: 'Eko Prasetyo',
    type: 'kecelakaan',
    description:
      'Kecelakaan motor saat perjalanan pulang kerja. Mengalami patah tulang kaki dan dirawat di rumah sakit.',
    status: 'resolved',
    reportedAt: '2024-03-17T19:30:00Z',
    handledBy: 'Admin Yamada',
    handlingNotes:
      'Sudah dikoordinasikan dengan asuransi dan rumah sakit. Biaya pengobatan ditanggung asuransi perusahaan.',
    resolvedAt: '2024-03-18T12:00:00Z',
  },
  {
    id: 'er6',
    participantId: 'p6',
    participantName: 'Fitri Handayani',
    type: 'medis',
    description:
      'Demam tinggi dan sesak napas. Dicurigai COVID-19. Butuh bantuan untuk tes dan isolasi.',
    status: 'reported',
    reportedAt: '2024-03-21T07:15:00Z',
  },
  {
    id: 'er7',
    participantId: 'p7',
    participantName: 'Gunawan Setiawan',
    type: 'hukum',
    description:
      'Visa kerja bermasalah karena perusahaan tidak memperpanjang kontrak sesuai kesepakatan awal.',
    status: 'in-progress',
    reportedAt: '2024-03-16T11:40:00Z',
    handledBy: 'Admin Nakamura',
    handlingNotes:
      'Sedang dalam proses mediasi dengan perusahaan melalui Legal Aid Indonesia Tokyo.',
  },
  {
    id: 'er8',
    participantId: 'p8',
    participantName: 'Hani Rahmawati',
    type: 'kehilangan-dokumen',
    description:
      'Dompet hilang berisi semua kartu identitas dan uang. Butuh bantuan pengurusan dokumen dan bantuan finansial sementara.',
    status: 'resolved',
    reportedAt: '2024-03-14T13:25:00Z',
    handledBy: 'Admin Suzuki',
    handlingNotes:
      'Dokumen sudah diurus melalui KBRI. Bantuan finansial darurat sudah diberikan.',
    resolvedAt: '2024-03-16T09:30:00Z',
  },
];
